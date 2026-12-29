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
    {f:'First I sit with the people who’ll use_it. Then_I_build.',id:'approach'},
    {id:'crm',n:'Real estate CRM',p:[['Real estate',3518,19],['CRM',1604,40]],l:[['Real estate CRM',5357,19]],
      say:'A client had Salesforce. I built this next door, and they chose it.'},
    {id:'utildraw',n:'UtilDraw',p:[['Util',1206,22],['Draw',1860,19]],l:[['UtilDraw',3130,22]],
      say:'You describe a flowchart. It draws three, and you pick one.'},
    {f:'Why the visitor card? I work on-site at L&amp;T Finance, for Utilitarian Labs.'},
    {id:'devhack',n:'DevHack',p:[['Dev',1267,19],['Hack',1704,19]],l:[['DevHack',2982,19]],
      say:'Our college had no 36-hour hackathon. Three of us stayed up and made one.'},
    {id:'sih',n:'Smart India Hackathon',p:[['Smart',2032,41],['India',1774,19],['Hackathon',3671,19]],l:[['Smart India',4009,41],['Hackathon',3671,19]],
      say:'Someone fell ill, so I filled in. We won.'},
    {f:'That was 2024. In 2023 I won another national one, Smart Agro Hackathon.'},
    {id:'rag',n:'RAG',p:[['RAG',1368,19]],l:[['Multi-modal RAG',5966,14]],
      say:'Ask a PDF a question. It answers with a finger on <span class="x-line">the line.</span>'},
    {end:['I’ve also spoken at','Microsoft Season of AI, twice,','and hosted three','international IEEE conferences']}      // its full stop is as big as he is
  ];
  var wide=matchMedia('(min-width:761px) and (min-aspect-ratio:9/10)');

  // the outlines that are needed as a shape, as points x y all the way: the opening of the R, and the w
  var OPEN={R:'M227 371Q295 371 330 416.5Q365 462 365 538Q365 612 324.5 653.5Q284 695 213 695Q160 695 160 655L160 426Q160 371 227 371Z'};
  var W='M187 -9Q174 -9 169 11L48 443Q41 467 34.5 474Q28 481 14 484L-1 487Q-14 490 -14 500Q-14 510 0 510L162 510Q176 510 176 500Q176 489 163 487L147 485Q123 482 117 473.5Q111 465 117 443L196 152Q199 142 205.5 142Q212 142 215 152L283 411Q285 419 285.5 427Q286 435 283 444Q276 468 269.5 474.5Q263 481 249 484L234 487Q221 490 221 500Q221 510 235 510L397 510Q411 510 411 500Q411 489 398 487L382 485Q358 482 353 473.5Q348 465 352 443L416 154Q418 144 424.5 144Q431 144 434 154L510 425Q518 452 514.5 465.5Q511 479 486 483L465 487Q452 490 452 500Q452 510 466 510L591 510Q605 510 605 499Q605 489 593 485L584 482Q569 477 558 464Q547 451 538 419L424 11Q419 -9 405 -9Q393 -9 388 11L310 331Q307 342 300.5 342.5Q294 343 291 331L205 11Q200 -9 187 -9Z';

  function letters(id,t){                                                        // the i he will be, and the w he finishes, keep their place but not their ink
    if(id==='sih') return t.replace(/i(?=a)/,'<span class="x-gone">i</span>');
    if(id==='utildraw') return t.replace(/w$/,'<span class="x-gone">w</span>');
    return t;
  }
  function word(w){
    var rows=wide.matches?w.l:w.p;
    return '<section class="x-w x-'+w.id+'" data-w="'+w.id+'"><h2 class="x-n"><button class="x-b" data-go="'+w.id+'" aria-label="'+w.n+', the story" aria-haspopup="dialog">'+
      rows.map(function(r){ return '<span class="x-l" style="--k:'+r[1]/1000+';--b:'+r[2]/1000+'">'+letters(w.id,r[0])+'<i></i></span>'; }).join(' ')+'</button></h2><div class="x-h" aria-hidden="true"></div>'+
      '<p class="x-t">'+w.say+'</p><button class="x-s" data-story="'+w.id+'" aria-label="The story of '+w.n+'">The story'+Site.ico.arr+'</button></section>';
  }
  function fact(w){ return '<p class="x-f"'+(w.id?' id="'+w.id+'"':'')+'>'+w.f.replace(/_/g,'&nbsp;')+'</p>'; }
  function end(w){ return '<div class="x-end" data-w="end"><p class="x-f">'+w.end.join('<br>')+'<i class="x-dot"></i></p><div class="x-h x-on" aria-hidden="true"></div></div>'; }
  function page(){ return '<div class="x-page" id="work" data-off="0">'+WORDS.map(function(w){ return w.f?fact(w):w.end?end(w):word(w); }).join('')+'</div>'; }

  // ---------- where he lives: the letter (counted without the spaces) and how tall he is there, on a phone and on a laptop.
  // Under 1 it is a share of the letters' size: there he has to fit the letter
  var HOME={utilpulse:[0,68,96],meetingiq:[8,78,96],crm:[11,100,104],utildraw:[7,84,110],devhack:[3,68,100],sih:[8,.705,.705],rag:[1,.372,.372,12]};
  // poses of his own for this page
  var LETTER={on:'feet',lean:0,head:0,yaw:0,arm:[-38,38],arm2:[38,-38],leg:[-2,0,0],leg2:[2,0,0],sm:.7},       // straight up, arms at his sides: an i
      SPENT=knees(48,-16), BREATH=knees(44,-22), OH=knees(42,-44),                                              // just arrived, hands on his knees. Then he notices
      BATH={on:'seat',lean:-20,head:10,arm:[44,46],arm2:[20,30],leg:[126,100,0],leg2:[121,95,0]},       // in the bowl of the U, his back against the wall
      BATHSIP={on:'seat',lean:-18,head:-4,arm:[46,104],arm2:[20,30],leg:[126,100,0],leg2:[121,95,0]},
      GIVE={on:'seat',lean:4,head:-4,arm:[58,30],arm2:[-24,-6],leg:[128,104,0],leg2:[124,97,0]},        // in the Q
      THROW={on:'seat',lean:12,head:-6,arm:[104,16],arm2:[-34,-6],leg:[128,104,0],leg2:[124,97,0]},
      LOW={on:'feet',lean:30,head:-18,arm:[40,20],arm2:[24,40],leg:[98,122,0],leg2:[84,118,-14]},        // at the w: the pen is at the foot of the stroke
      HIGH={on:'feet',lean:-3,head:-16,arm:[140,10],arm2:[-14,16],leg:[5,4,-30],leg2:[-9,8,-30]};       // and at its top
  function knees(lean,head){                                                    // his hands lie on his knees, however far he is bent
    var r=Math.PI/180, x=18.5-28*Math.sin(lean*r), y=7.4+28*Math.cos(lean*r), d=Math.min(26.9,Math.hypot(x,y)), u=(Math.atan2(x,y)-Math.acos((27+d*d)/(28*d)))/r, e=180-Math.acos((365-d*d)/364)/r;
    return {on:'feet',lean:lean,head:head,arm:[u,e],arm2:[u+5,e],leg:[62,88,0],leg2:[54,80,0],sm:0};
  }
  // a letter is seen from the front: the arms go behind the hoodie, hood and card come to the middle, one shoe points left. Returns his two eyes
  function front(svg){
    var g=svg.firstChild, hand=g.lastChild, near=hand.previousSibling, card=g.querySelector('g>rect').parentNode, band=card.previousSibling, hood=card.nextSibling, head=hood.nextSibling, body=band.previousSibling, shoe=body.previousSibling.previousSibling, v=band.cloneNode(false), w=g.cloneNode(false);
    g.insertBefore(hand,g.firstChild); g.insertBefore(near,hand);
    shoe.firstChild?[].forEach.call(shoe.children,function(c){ c.setAttribute('transform','scale(-1 1)'); }):shoe.setAttribute('d',shoe.getAttribute('d').replace(/(-?[\d.]+) (-?[\d.]+)/g,function(a,x,y){ return -x+' '+y; }).replace('H7.4','H-7.4'));
    [].forEach.call(card.children,function(c){ c.setAttribute('transform','translate(-4.8 0)'); });
    v.setAttribute('d','M-8.6 -9.4L-4.8 .6L-1 -9.4'); card.insertBefore(v,card.firstChild); band.style.display='none';
    w.setAttribute('transform','translate(2.1 0)'); g.insertBefore(w,hood); w.appendChild(hood);
    return [head.children[4],head.children[5]];
  }
  function plus(p,o){ var q={}, k; for(k in p) q[k]=p[k]; for(k in o) q[k]=o[k]; return q; }

  BODIES.x={
    n:'In the letters',
    d:'A few very big words, and he lives in them.',
    html:page,
    init:function(R){
      var quiet=Covers.quiet, big=wide.matches, scenes=[], came={}, ready=false, dead=false, was='', mouse=null;
      function all(e,s){ return [].slice.call(e.querySelectorAll(s)); }
      function here(){ return !dead&&window.Man&&Man.mount; }

      // ---------- one word and everything that happens in it
      function Scene(el){
        var S={id:el.getAttribute('data-w'),el:el,h:el.querySelector('.x-h'),timers:[],m:null,seen:false}, H=HOME[S.id];
        S.size=(H?H[big?2:1]:big?96:72)*(big?1:Math.max(1,Math.min(1.45,R.querySelector('.x-page').offsetWidth/342)));      // on a tablet the letters grow, and he a little with them
        S.later=function(f,ms){ var t=setTimeout(function(){ if(S.live&&!dead) f(); },ms); S.timers.push(t); return t; };
        // where the letter starts, where it stands, and how large one thousandth of it is
        S.measure=function(c){
          if(!H) return;
          var n=c==null?big&&H[3]||H[0]:c, b=S.h.getBoundingClientRect(), g=document.createRange(), L=all(el,'.x-l');
          for(var l=0;l<L.length;l++){
            var w=document.createTreeWalker(L[l],4), t;
            while((t=w.nextNode())) for(var i=0;i<t.length;i++) if(t.data[i]!==' '&&n--===0){
              g.setStart(t,i); g.setEnd(t,i+1);
              var x=g.getBoundingClientRect().left-b.left, y=L[l].lastChild.getBoundingClientRect().bottom-b.top, u=parseFloat(getComputedStyle(L[l]).fontSize)/1000;
              if(c!=null) return [x,y,u];                                         // another letter was asked for
              S.x=x; S.y=y; S.u=u;
              if(H[big?2:1]<1) S.size=H[big?2:1]*S.u*1000;
              return;
            }
          }
        };
        S.at=function(ux,uy){ return [S.x+ux*S.u,S.y-uy*S.u]; };
        S.cup=function(){                                                       // his tea is still where he left it, in the first U
          var c=S.measure(0), k=S.size*(big?.0088:.0081); if(c) S.h.insertAdjacentHTML('beforeend','<svg class="x-cup" width="'+12*k+'" height="'+10*k+'" viewBox="-2 -6 12 10" style="left:'+(c[0]+286*c[2])+'px;top:'+(c[1]-31*c[2]-10*k)+'px"><path d="M-1 -4.6H7L6 2.2Q5.6 3.2 4.2 3.2H1.8Q.4 3.2 0 2.2Z" fill="#FDFEFF" stroke="#0B2E63" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 -3C10 -3.4 9.8 .8 6.4 .6" fill="none" stroke="#0B2E63" stroke-width="1.4"/></svg>');
        };
        S.man=function(ux,uy,pose,o){ var p=S.at(ux,uy); return S.put(p[0],p[1],pose,o); };
        S.put=function(x,y,pose,o){
          o=o||{}; S.m=Man.mount(o.host||S.h,{x:x,y:y,size:o.size||S.size,dir:o.dir||1,pose:pose}); if(quiet) S.m.alive(false); return S.m;
        };
        S.on=function(){ if(S.live||!here()) return; S.live=true; S.measure(); PLAY[S.id].on(S,came[S.id]||quiet); };
        S.off=function(){
          S.live=S.seen=S.letter=false; S.eyes=null; S.h.classList.remove('x-on'); S.timers.forEach(clearTimeout); S.timers=[]; cancelAnimationFrame(S.raf||0);
          if(S.m){ S.m.kill(); S.m=null; } S.h.innerHTML='';
        };
        S.enter=function(){ var first=!came[S.id]; if(S.id!=='sih') came[S.id]=1; S.seen=true; if(!quiet&&PLAY[S.id].enter) PLAY[S.id].enter(S,first); };
        return S;
      }

      var PLAY={
        // tea, while the rest of the word is at work
        utilpulse:{
          on:function(S){ S.man(232,44,BATH); S.m.prop('tea'); },
          enter:function(S){ (function sip(ms){ S.later(function(){ S.m.pose(BATHSIP,620); S.later(function(){ S.m.pose(BATH,700); sip(5400); },1900); },ms); })(350); },
          tap:function(S){ S.m.pose(BATHSIP,320); S.later(function(){ S.m.pose(BATH,600); },1500); }
        },
        // he hears everything, and hands out one sheet after another
        meetingiq:{
          on:function(S){ S.man(232,30,GIVE); S.m.prop('paper'); },
          enter:function(S){ (function next(ms){ S.later(function(){ PLAY.meetingiq.tap(S); next(3600); },ms); })(450); },
          tap:function(S){
            var m=S.m, z=S.size; if(S.busy) return; S.busy=true; S.later(function(){ S.busy=false; },2400);
            m.pose(plus(GIVE,{lean:-6,arm:[30,64]}),240);
            S.later(function(){ m.pose(THROW,200); },240);
            S.later(function(){
              var p=m.hand(), e=document.createElement('i'), out=innerWidth-S.h.getBoundingClientRect().left-p[0]+30;
              m.prop(null); e.className='x-sheet'; S.h.appendChild(e);
              function at(x,y,r){ return {transform:'translate3d('+(p[0]+x)+'px,'+(p[1]+y)+'px,0) rotate('+r+'deg)'}; }
              if(e.animate) e.animate([at(0,0,8),at(out*.34,-z*.62,-8),at(out*.68,-z*.42,14),at(out,-z*.86,-4)],{duration:2100,easing:'cubic-bezier(.25,.4,.55,1)',fill:'forwards'}).onfinish=function(){ e.remove(); };
            },420);
            S.later(function(){ m.pose(GIVE,520); },900);
            S.later(function(){ m.prop('paper'); },1500);
          }
        },
        // a light is on, and he is at home
        crm:{
          on:function(S,been){
            var a=S.at(160,695), r=document.createElement('div'), w=205*S.u, h=324*S.u;
            r.className='x-room'+(been?' x-lit':''); r.style.cssText='left:'+a[0]+'px;top:'+a[1]+'px;width:'+w+'px;height:'+h+'px';
            r.style.clipPath=r.style.webkitClipPath='path("'+shape(OPEN.R,S.u,-160,695)+'")'; r.innerHTML='<div></div>'; S.h.appendChild(r); S.room=r;
            S.put(been?w*.42:-S.size*.3,h+S.size*.6,'stand',{host:r.firstChild}); S.sill=[w,h];
            if(been) PLAY.crm.rest(S);
          },
          rest:function(S){ var w=S.sill[0], h=S.sill[1]; S.m.reach({near:[w*.68,h-S.u*24],far:[w*.2,h-S.u*22]}); S.m.look(w*.5,h+60); },
          enter:function(S,first){
            if(!first) return;
            S.later(function(){ S.room.classList.add('x-lit'); },180);
            S.later(function(){ S.m.walk(S.sill[0]*.42).then(function(ok){ if(ok&&S.live) PLAY.crm.rest(S); }); },260);
          },
          tap:function(S){ S.m.reach(null); S.m.pose('wave',240); S.later(function(){ S.m.pose('stand',500); PLAY.crm.rest(S); },1500); }
        },
        // he finishes the last stroke of the w
        utildraw:{
          on:function(S,been){
            // the pen goes from 150 up to where he can reach. What is higher than that is there from the start
            var top=Math.min(520,(S.size*1.09)/S.u); S.top=top; if(top>480) S.top=520;
            var o=S.at(0,0), v=S.u, id='x-cut';
            S.h.insertAdjacentHTML('beforeend','<div class="x-ink" style="left:'+(o[0]-14*v)+'px;top:'+(o[1]-520*v)+'px;width:'+640*v+'px;height:'+540*v+'px;overflow:visible"><svg viewBox="-14 -520 640 540" width="'+640*v+'" height="'+540*v+'">'+
              '<clipPath id="'+id+'"><path d="M-20 30H640V-150H425V-'+S.top+'H640V-540H-20Z"/></clipPath><clipPath id="'+id+'2"><rect x="425" y="-152" width="200" height="0"/></clipPath>'+
              '<g transform="scale(1 -1)"></g><path class="x-all" d="'+flip(W)+'"'+(been?'':' clip-path="url(#'+id+')"')+'/>'+(been?'':'<path d="'+flip(W)+'" clip-path="url(#'+id+'2)"/>')+'</svg></div>');
            S.rect=S.h.querySelector('rect'); S.all=S.h.querySelector('.x-all');
            S.man(been?655:600,0,been?'stand':LOW,{dir:-1}); if(big) S.cup(); S.m.prop('pen'); if(!been) PLAY.utildraw.at(S,0);
          },
          // the point of the pen when k of the stroke is done, and the ink up to it
          at:function(S,k){
            var y=150+(S.top-150)*k, x=y<420?448+(y-150)*.278:523+(y-420)*.09, t=S.at(x,Math.min(y,500)), z=S.size/100, e=[t[0]+z*(34-8*k),S.y];
            S.rect.setAttribute('y',-y); S.rect.setAttribute('height',y-150+2);
            S.m.place(e[0],e[1]); S.m.reach({near:[t[0]+8*z,t[1]+8.8*z]});
          },
          enter:function(S,first){ if(first) S.later(function(){ PLAY.utildraw.draw(S); },500); },
          draw:function(S){
            var t0=0, T=2300; S.m.pose(HIGH,T);
            (function step(n){
              if(!S.live||!S.m) return; if(!t0) t0=n||0; var k=n?Math.min(1,(n-t0)/T):0; k=k*k*(3-2*k);
              PLAY.utildraw.at(S,k);
              if(k<1){ S.raf=requestAnimationFrame(step); return; }
              S.all.removeAttribute('clip-path');
              S.later(function(){ S.m.reach(null); S.m.pose('stand',500); },260);
            })(0);
          },
          // once more over the end of the stroke. While he is still drawing he does not look up
          tap:function(S){
            if(S.all.hasAttribute('clip-path')) return; var z=S.size/100, t=S.at(523+(S.top-420)*.09,Math.min(S.top,500));
            S.m.pose(HIGH,200); S.m.reach({near:[t[0]+8*z,t[1]+8.8*z]}); S.later(function(){ S.m.reach(null); S.m.pose('stand',450); },1400);
          }
        },
        // through the night: he types, nods off, wakes up and goes on
        devhack:{
          on:function(S){ S.man(262,388,'type'); S.m.prop('laptop'); },
          enter:function(S){ (function night(){ S.m.play('typing'); S.later(function(){ S.m.play('snoring',{ms:900}); S.later(function(){ S.m.pose(plus(Man.poses.type,{lean:2,head:-10}),150); S.later(night,420); },2600); },4200); })(); },
          tap:function(S){ S.m.pose(plus(Man.poses.type,{lean:0,head:-14}),180); S.later(function(){ S.m.play('typing'); },1500); }
        },
        // the one thing: the word misses a letter. He comes in late, and is the letter
        sih:{
          on:function(S,been){ if(been) PLAY.sih.be(S); },
          be:function(S){ if(!S.m) S.man(113,0,LETTER); if(!S.eyes) S.eyes=front(S.h.querySelector('.man')); S.letter=true; },       // a pose of his own: he only blinks
          enter:function(S){
            if(S.m) return;
            S.later(function(){                                                  // on a phone from the left, on a laptop the short way, from the right
              var home=S.at(113,0), b=S.h.getBoundingClientRect(), back=home[0]+S.size*(big?.17:-.19), out=big?innerWidth-b.left+S.size*.45:-b.left-S.size*.45;
              S.put(out,home[1],'stand',{dir:big?-1:1});
              S.m.run(back,{speed:S.size*3.5}).then(function(ok){                // behind the letters, as one runs behind columns
                if(!ok||!S.live) return;
                S.h.classList.add('x-on'); S.m.pose(SPENT,200);
                S.later(function(){ S.m.pose(BREATH,220); },240);
                S.later(function(){ S.m.pose(OH,150); },520);
                S.later(function(){ S.eyes=front(S.h.querySelector('.man')); S.m.place(home[0],home[1],190); S.m.pose(LETTER,200); },820);
                S.later(function(){ PLAY.sih.be(S); Site.kick(); },1040);
              });
            },120);
          },
          tap:function(S){ if(S.letter){ S.m.pose(plus(LETTER,{head:16}),170); S.later(function(){ S.m.pose(LETTER,200); },230); } }
        },
        // he stands behind the A, his head in its opening, and keeps a finger on the line
        rag:{
          on:function(S,been){ S.man(208,0,been?'stand':'crouch'); if(been) PLAY.rag.hold(S); },
          hold:function(S){ S.m.reach({near:S.at(258,290),far:S.at(160,290)}); S.el.classList.add('x-held'); },
          enter:function(S,first){ if(first) S.later(function(){ PLAY.rag.hold(S); S.m.pose('stand',520); },500); },
          tap:function(S){ S.m.pose('crouch',280); S.later(function(){ S.m.pose('stand',500); },1100); }
        },
        end:{
          on:function(S){ var d=S.el.querySelector('.x-dot').getBoundingClientRect(), b=S.h.getBoundingClientRect(); S.put(d.left-b.left+d.width/2,d.top-b.top+1,'sit'); }
        }
      };
      function flip(d){ var i=0; return d.replace(/-?\d+(\.\d+)?/g,function(n){ return i++%2?-n:n; }); }      // the font counts upwards, a picture downwards
      // an outline of the font, in px
      function shape(d,u,dx,top){ var i=0; return d.replace(/-?\d+(\.\d+)?/g,function(n){ return ((i++%2?top-n:+n+dx)*u).toFixed(2)+' '; }); }

      // the sentence of a word stands under the letter he lives in
      function lay(){
        scenes.forEach(function(S){
          var t=S.el.querySelector('.x-t'); if(!t||!big) return;
          S.measure(); var w=S.el.offsetWidth, x=Math.max(0,Math.min(S.x+20*S.u,w-t.offsetWidth)); S.el.style.setProperty('--at',Math.round(x)+'px');
        });
      }
      // he is a letter now and holds still. Only his eyes go with you: with the page, and on a laptop with the mouse
      function eyes(S,r){
        var x=0, y=innerHeight*.5-(r.top+S.y-S.size*.5), t; if(mouse){ x=mouse[0]-(r.left+S.m.at.x); y=mouse[1]-(r.top+S.y-S.size*.86); }
        t='translate('+(Math.max(-1,Math.min(1,x/260*S.m.at.dir))*1.7).toFixed(2)+' '+(Math.max(-1,Math.min(1,y/260))*1.8).toFixed(2)+')'; S.eyes.forEach(function(e){ e.setAttribute('transform',t); });
      }
      function point(e){ if(e.pointerType!=='mouse') return; mouse=[e.clientX,e.clientY]; scenes.forEach(function(S){ if(S.letter) eyes(S,S.el.getBoundingClientRect()); }); }
      function frame(){
        if(!ready) return false;
        var vh=innerHeight;
        scenes.forEach(function(S){
          var r=S.el.getBoundingClientRect(), near=r.top<vh*1.5&&r.bottom>-vh*.5;
          if(near) S.on(); else if(S.live) S.off();
          var y=r.top+(S.y==null?r.height*.5:S.y), late=S.id==='sih';
          if(S.letter){                                                          // it counts when somebody has seen him become the letter. If not, he comes again
            eyes(S,r); if(!came.sih){ if(y<vh*1.02&&y>vh*.16) came.sih=1; else{ S.off(); if(near) S.on(); return; } }
          }
          if(!near||S.seen) return;
          if(y<vh*.97&&y>vh*(late?.2:.08)) S.enter();
        });
        return false;
      }
      function click(e){
        var b=e.target.closest('[data-go]'); if(!b) return;
        var id=b.getAttribute('data-go'), S=scenes.filter(function(s){ return s.id===id; })[0];
        if(quiet||!S||!S.m||!S.seen){ Story.open(id,b); return; }
        if(PLAY[id].tap) PLAY[id].tap(S); else S.m.play('nod');
        clearTimeout(click.t); click.t=setTimeout(function(){ if(!dead) Story.open(id,b); },620);
      }
      function start(){ if(dead) return; R.querySelector('#approach').setAttribute('data-off',Math.round(innerHeight*.4)); scenes=all(R,'[data-w]').map(Scene); lay(); was=key(); ready=true; Site.kick(); }
      function key(){ return innerWidth+'/'+R.querySelector('.x-page').offsetWidth; }
      function stop(){ scenes.forEach(function(S){ S.off(); }); scenes=[]; }
      R.addEventListener('click',click); if(!quiet) window.addEventListener('pointermove',point,{passive:true});
      (document.fonts&&document.fonts.load?document.fonts.load('400 100px "Instrument Serif"'):Promise.resolve()).then(start,start);

      return {frame:frame,
        size:function(){ if(key()===was&&big===wide.matches) return; stop(); if(big!==wide.matches){ big=wide.matches; R.innerHTML=page(); Site.wire(R); } start(); },
        kill:function(){ dead=true; stop(); clearTimeout(click.t); R.removeEventListener('click',click); window.removeEventListener('pointermove',point); }};
    }
  };
})();

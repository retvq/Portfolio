// Body y, "The Monday after".
// The seven projects told as one week. One day per screen: its name, one line, him on it with one thing, a sentence, the project.
// On the wall behind him hangs one window, and the skies in it add up to one day: morning on Monday, night on Friday, morning again.
// Then the Monday after: he sits alone with his feet up and a cup of tea, the view gets wider, and all seven are still running by themselves.
//
// Everything is drawn in units: a scene is 342 wide and 210 high, and its lower edge is the line. --u (set here) is how large a unit is.
// The things (THING) stand with their foot at 0,0, so that the last picture can use the same drawings, only smaller.
(function(){

  var INK='#0B2E63', WHITE='#FDFEFF', TALL=76;               // his own two colours, and his height in units

  // ---------- the things, in his own thin line
  function page(c){ return '<g class="y-pg '+c+'"><rect x="-6" y="-8" width="12" height="16" rx="1"/><path d="M-3-4h6M-3-.5h6M-3 3h3.4"/></g>'; }
  function floors(){ for(var o='',y=0;y<8;y++) for(var x=0;x<3;x++) o+='M'+(x*17-21)+' '+(y*20-176)+'h8v10h-8z'; return o; }
  var THING={
    stool:'<path d="M-10-23H10M-7-23L-9 0M7-23L9 0M-8-9H8"/>',
    // somebody's table, and on it the laptop the pages come out of
    table:'<path d="M-52-37H52M-43-37V0M43-37V0"/><path d="M-4-38.6H12L18-51"/><g transform="translate(15 -50)">'+page('y-1')+page('y-2')+page('y-3')+'</g>',
    clock:'<path d="M0 0V-104M-10 0H10"/><circle cy="-134" r="30" fill="'+WHITE+'"/><g transform="translate(0 -134)"><path d="M0-25v3M25 0h-3M0 25v-3M-25 0h3"/><g class="y-hh"><path d="M0 0L-9-9"/></g><g class="y-mm"><path d="M0 0V-19"/></g><g class="y-ss"><path d="M0 5V-22"/></g><circle r="1.6" fill="'+INK+'"/></g>',
    tower:'<path d="M-32 0V-190H32V0" fill="'+WHITE+'"/><path class="y-fl" d="'+floors()+'"/><path d="M-6 0V-13H6V0"/><g class="y-on y-1"><rect x="13" y="-116" width="8" height="10"/></g><g class="y-on y-2"><rect x="-4" y="-156" width="8" height="10"/></g><g class="y-on y-3"><rect x="-21" y="-76" width="8" height="10"/></g>',
    // he draws the first box (y-a). The rest draws itself
    board:'<path d="M-42-32L-50 0M42-32L50 0"/><rect x="-64" y="-114" width="128" height="82" rx="2" fill="'+WHITE+'"/><path class="y-dr y-a" pathLength="1" d="M-52-61H-36V-47H-52Z"/>'+
      '<path class="y-dr y-b" pathLength="1" d="M-36-54H-6V-97H18M-6-75H18M-6-54H18"/><g class="y-pk"><rect x="18" y="-82" width="30" height="14"/></g><path class="y-dr y-c" pathLength="1" d="M18-104H48V-90H18ZM18-82H48V-68H18ZM18-61H48V-47H18Z"/>',
    tent:'<path class="y-no" d="M0-110L-72 0H72Z" fill="'+WHITE+'"/><path class="y-lt" d="M0-106C-3-66-18-30-40 0H40C18-30 3-66 0-106Z"/><path d="M-72 0L5-118M72 0L-5-118"/><path d="M0-108C-3-66-18-30-40 0M0-108C3-66 18-30 40 0"/>',
    podium:'<rect x="-26" y="-30" width="52" height="30" fill="'+WHITE+'"/><path d="M-4-19L1-23V-7"/><path d="M19-30V-98"/><g transform="translate(19 -98)"><path class="y-fg" d="M0 1L27 9L0 18Z" fill="'+WHITE+'"/></g>',
    // a reading lamp that reads
    lamp:'<path d="M-18 0H0M-9 0V-22"/><rect x="-25" y="-64" width="32" height="42" rx="1" fill="'+WHITE+'"/><g transform="translate(30 -84)"><g class="y-hd"><path class="y-be" d="M-9 9L-54 24L-30 54Z"/></g></g>'+
      '<path class="y-fl" d="M-19-55H1M-19-48H1M-19-41H1M-19-34H-7"/><path class="y-rd" d="M-19-55h6"/>'+
      '<path d="M32 0H52M42 0L52-46L30-84"/><circle cx="52" cy="-46" r="1.6" fill="'+INK+'"/><g transform="translate(30 -84)"><g class="y-hd"><path d="M2-4L-13 3L-4 16L5 3Z" fill="'+WHITE+'"/></g></g>',
    bench:'<path d="M-46-16H46M-39-16V0M39-16V0"/>',
    chair:'<path d="M-12-23H9M-11-23L-27-60M-9-23L-13 0M7-23L10 0"/>',
    crate:'<path d="M-10-24.6H9M-7-24.6L-9 0M6-24.6L8 0"/>'
  };
  function thing(n,x,s,c){ return '<g class="y-g '+(c||'')+'" transform="translate('+x+' 210)'+(s?' scale('+s+')':'')+'">'+THING[n]+'</g>'; }

  // ---------- poses of his that only this week needs
  var LEGS={leg:[80,76],leg2:[72,66]}, OUT={leg:[92,4,62],leg2:[89,0,60]};
  function mix(a,b){ var o={on:'seat'}, k; for(k in a) o[k]=a[k]; for(k in b) o[k]=b[k]; return o; }
  var POSE={
    listen:mix(LEGS,{lean:17,head:-3,arm:[256,-107],arm2:[52,34]}),                 // a hand behind the ear
    tea:mix(LEGS,{lean:-3,head:-6,arm:[24,84],arm2:[26,16]}),
    sip:mix(LEGS,{lean:-9,head:-12,arm:[70,140],arm2:[26,16]}),
    night:mix(OUT,{lean:9,head:18,arm:[26,62],arm2:[32,58]}),
    night2:mix(OUT,{lean:9,head:16,arm:[30,58],arm2:[28,62]}),
    lie:{on:'seat',lean:-86,head:-34,arm:[-150,-110],arm2:[-140,-110],leg:[130,88,0],leg2:[97,12,50]},
    lie2:{on:'seat',lean:-84,head:-34,arm:[-150,-110],arm2:[-140,-110],leg:[127,81,0],leg2:[97,12,50]},
    rest:{on:'seat',lean:-26,head:10,arm:[34,86],arm2:[264,-98],leg:[98,10,64],leg2:[95,7,58]},
    rest2:{on:'seat',lean:-24,head:4,arm:[66,142],arm2:[264,-98],leg:[98,10,64],leg2:[95,7,58]}
  };

  // Only the pose called sleep closes his eyes, so he takes this one under that name
  function asleep(m,p,ms){ var s=Man.poses.sleep; Man.poses.sleep=p; m.pose('sleep',ms); Man.poses.sleep=s; }

  // ---------- the week. win: the window on the wall, x y width height. back and front: what stands behind and before him.
  // play: what happens once, when the day arrives. keep: the one small thing that goes on, every so many ms
  var WEEK=[
    {d:'Monday',id:'meetingiq',n:'MeetingIQ',t:'An hour of talking. About two minutes later, everyone has their own minutes.',
      sky:'day',win:[226,8,78,104],back:thing('stool',74),front:thing('table',146),man:{x:74,y:187,pose:'listen'},
      play:function(c){ c.then(900,function(){ c.live('y-go'); c.look(262,50); }).then(2600,function(){ c.pose('sit',600); }).then(1800,function(){ c.look(); }); }},

    {d:'Tuesday',id:'utilpulse',n:'UtilPulse',t:'At first it counted time wrong. Now only real typing and real clicks count.',
      sky:'white',win:[20,14,78,104],back:thing('stool',146)+thing('clock',252),man:{x:146,y:187,pose:'tea',prop:'tea'},
      play:function(c){
        c.look(252,76);
        c.turn('.y-mm',[-1080,150,0],3400); c.turn('.y-hh',[-90,12,0],3400);
        c.then(3500,function(){ c.live('y-go'); }).then(700,function(){ c.pose('sip',700); }).then(1700,function(){ c.pose('tea',700); });
      },
      keep:[9000,function(c){ c.pose('sip',700).then(1500,function(){ c.pose('tea',700); }); }]},

    {d:'Wednesday',id:'crm',n:'Real estate CRM',t:'Pick a building, pick a floor. The client picked it over Salesforce.',
      sky:'gold',win:[26,10,78,104],back:thing('tower',250),man:{x:158,y:210,pose:'stand'},
      play:function(c){
        c.look(266,100);
        c.then(500,function(){ c.pose('pointup',450); }).then(900,function(){ c.live('y-go'); }).then(1500,function(){ c.pose('stand',600); });
      }},

    {d:'Thursday',id:'utildraw',n:'UtilDraw',t:'Drawing a flowchart by hand was slow. Now you describe one and get three.',
      sky:'dusk',win:[18,6,78,104],back:thing('board',232),man:{x:171,y:210,pose:'stand',prop:'pen'},
      play:function(c){ c.draw(function(){ c.live('y-go'); c.look(270,120); }); }},

    {d:'Friday',id:'devhack',n:'DevHack',t:'Three of us started a hackathon. Over 200 people stayed up with us.',
      sky:'night',win:[30,10,78,104],back:thing('tent',222),man:{x:210,y:210,pose:'night',prop:'laptop'},
      play:function(c){ c.live('y-go'); },
      keep:[300,function(c,n){ if(n%14<10) c.pose(n%2?'night2':'night',150); }]},

    {d:'Saturday',id:'sih',n:'Smart India Hackathon 2024',t:'A teammate fell ill and I was called in. We won the national finale.',
      sky:'dawn',win:[22,8,78,104],back:thing('podium',254),man:{x:-40,y:210,pose:'stand'},rest:{x:247,y:180},
      play:function(c){
        c.live('y-go');
        c.m.run(c.u*204).then(function(ok){ if(!ok) return; c.m.play('jump',{ms:760}); c.then(250,function(){ c.m.place(c.u*247,c.u*180,330); }).then(900,function(){ c.pose('cheer',240); }).then(1500,function(){ c.pose('stand',500); }); });
      }},

    {d:'Sunday',id:'rag',n:'Multi-modal RAG',t:'It reads the whole document, tables and figures too. I sleep.',
      sky:'day',win:[26,8,78,104],back:thing('bench',116)+thing('lamp',242),front:'<g class="y-nap"><g><path d="M-12 3L-1-3L11 2L9 4.6L-1 .2L-10 5.6Z" fill="'+WHITE+'"/></g></g>',man:{x:122,y:194,pose:'lie'},
      play:function(c){ c.live('y-go'); },
      keep:[1900,function(c,n){ asleep(c.m,POSE[n%2?'lie':'lie2'],1800); }]}
  ];

  // ---------- the last picture: everybody at once. [thing, where, how large, on which floor], for a phone 390 wide (the line goes on over three
  // floors) and for a laptop 1440 wide (one long line). h: how high the picture is, most: how much larger it may get, full: the screen it needs
  var ALL={
    phone:{w:390,h:430,most:1.45,full:740,man:[200,74,290],win:[82,134,.95],floors:[128,290],set:[['table',80,.86,128],['clock',212,.74,128],['board',306,.8,128],['tower',80,.74,290],['tent',100,.95,430],['podium',222,.9,430],['lamp',312,.9,430]]},
    wide:{w:1440,h:440,most:1.3,full:820,man:[652,98,440],win:[-22,322,1.36],floors:[],set:[['table',190,1,440],['clock',342,1,440],['tower',482,1,440],['board',870,.92,440],['tent',1028,.86,440],['podium',1158,.9,440],['lamp',1262,.95,440]]}
  };

  function win(w,sky){ return '<div class="y-w" style="--wx:'+w[0]+';--wy:'+w[1]+';--ww:'+w[2]+';--wh:'+w[3]+'"><div class="y-p">'+Site.sky(sky,1)+'</div></div>'; }
  function svg(c,s){ return '<svg class="y-s '+c+'" viewBox="0 0 342 210">'+(s||'')+'</svg>'; }
  function day(o,i){
    return '<section class="y-d"><h2 class="y-n">'+o.d+'</h2><div class="y-st" data-i="'+i+'" aria-hidden="true"><div class="y-box">'+win(o.win,o.sky)+svg('y-back',o.back)+'<div class="y-m"></div>'+svg('y-front',o.front)+'</div></div>'+
      '<div class="y-x"><p class="y-t">'+o.t+'</p><button class="y-l" data-story="'+o.id+'">'+o.n+Site.ico.arr+'</button></div></section>';
  }

  BODIES.y={
    n:'The Monday after',
    d:'One week, one small scene a day, on one line.',
    html:function(){
      return '<p class="y-t y-o" id="work" data-off="0">'+'Seven projects, told as one week.<br>It took a little longer.'+'</p>'+WEEK.map(day).join('')+
        '<p class="y-t y-c" id="approach">'+'I stay on a project until<br>its Mondays are boring.'+'</p><div class="y-st y-low" data-k="mid" aria-hidden="true"><div class="y-m"></div></div>'+
        '<section class="y-d y-z"><h2 class="y-n">The Monday <span>after.</span></h2><div class="y-st y-all" aria-hidden="true"><div class="y-cam"></div></div><p class="y-t y-e">Nothing to report.</p></section>'+
        '<dl class="y-cr"><div><dt>These days</dt><dd>On-site at L&amp;T_Finance, for Utilitarian_Labs</dd></div><div><dt>Also won</dt><dd>Smart Agro Hackathon 2023, national as_well</dd></div><div><dt>Spoke at</dt><dd>Microsoft Season of_AI, twice</dd></div><div><dt>Hosted</dt><dd>Three international IEEE conferences, about 900_people</dd></div></dl>'.replace(/_/g,'&nbsp;')+'<div class="y-st y-low y-fin" data-k="end" aria-hidden="true"><div class="y-m"></div></div>';
    },

    init:function(R){
      var quiet=Covers.quiet, scenes=[], U=1, wide=innerWidth;
      function all(s,r){ return [].slice.call((r||R).querySelectorAll(s)); }
      function phone(){ return innerWidth<1000; }

      // One scene: his orders in units, and a clock that stops when the page goes
      function Scene(st,o){
        var c={u:U,m:null,seen:false,dead:false,timers:[]};
        function after(ms,f){ c.timers.push(setTimeout(function(){ if(!c.dead) f(); },ms)); }
        // c.then(ms,f).then(ms,f): one after the other
        function chain(at){ return {then:function(ms,f){ after(at+ms,f); return chain(at+ms); }}; }
        c.then=function(ms,f){ return chain(0).then(ms,f); };
        c.q=function(s){ return st.querySelector(s); };
        c.live=function(k){ st.classList.add(k); };
        c.look=function(x,y){ if(x==null) c.m.look(null); else c.m.look(x*c.u,y*c.u); };
        c.pose=function(p,ms){ c.m.pose(POSE[p]||p,ms); return chain(0); };
        c.turn=function(s,a,ms){ var e=c.q(s); if(e.animate) e.animate(a.map(function(d,i){ return {transform:'rotate('+d+'deg)',offset:[0,.72,1][i],easing:i?'ease-in-out':'cubic-bezier(.3,.1,.3,1)'}; }),{duration:ms}); };
        // he draws the first box: the line goes where his pen goes
        c.draw=function(done){
          var a=c.q('.y-a'), L=a.getTotalLength(), t0=0, T=1300, big=TALL/100;
          c.pose({lean:9,head:-4,arm:[60,40],arm2:[-6,20],leg:[-6,3],leg2:[10,5]},420);
          c.then(420,function(){
            (function go(n){
              if(c.dead) return; t0=t0||n; var k=Math.min(1,(n-t0)/T), e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, p=a.getPointAtLength(L*e);
              a.style.strokeDashoffset=1-e;
              c.m.reach({near:[(232+p.x-8*big)*c.u,(210+p.y+8.8*big)*c.u]});
              if(k<1) c.raf=requestAnimationFrame(go); else { a.style.strokeDashoffset=0; c.then(260,function(){ c.m.reach(null); c.pose('stand',500); done(); }); }
            })(performance.now());
          });
        };
        c.play=function(){ if(c.played||!c.m) return; c.played=true; if(o.play) o.play(c); };
        c.see=function(is){ c.seen=is; st.classList.toggle('y-off',!is); if(is) c.play(); };
        c.build=function(){
          if(c.m) c.m.kill(); c.u=U; if(!window.Man||!Man.mount) return;
          var p=c.played&&o.rest||o.man; if(quiet&&o.rest) p=o.rest;
          c.m=Man.mount(c.q('.y-m'),{x:p.x*U,y:p.y*U,size:TALL*U,pose:POSE[o.man.pose]||o.man.pose}); if(o.man.prop) c.m.prop(o.man.prop);
          if(o.id==='rag'){ asleep(c.m,POSE.lie,0); var h=c.m.point('head'); c.q('.y-nap').setAttribute('transform','translate('+(h[0]/U).toFixed(1)+' '+(h[1]/U-7.4).toFixed(1)+')'); }
        };
        c.kill=function(){ c.dead=true; c.timers.forEach(clearTimeout); clearInterval(c.iv); cancelAnimationFrame(c.raf); if(c.m) c.m.kill(); };
        if(o.keep&&!quiet&&window.Man&&Man.mount){ var n=0; c.iv=setInterval(function(){ if(c.seen&&c.played&&!c.dead) o.keep[1](c,n++); },o.keep[0]); }
        st._c=c; return c;
      }

      function unit(){ U=phone()?Math.min(1.5,(innerWidth-48)/342,Math.max(.8,innerHeight/600)):Math.min(1.42,Math.max(1,innerHeight/640)); R.style.setProperty('--u',U); }
      unit();
      all('.y-st[data-i]').forEach(function(st){ var c=Scene(st,WEEK[+st.dataset.i]); scenes.push(c); c.build(); });

      // The Monday after. He sits there, and while the page comes up the seven come back in from both sides,
      // each one still doing what it did. The scroll moves them, so nobody can pass him before they are there
      function Last(st){
        var c={m:null,seen:false,dead:false,timers:[]}, W=0, cam=st.querySelector('.y-cam'), now=quiet?1:0, to=now, mv=[], small=true, raf=0;
        function after(ms,f){ c.timers.push(setTimeout(function(){ if(!c.dead) f(); },ms)); }
        function set(){
          var e=1-now*now*(3-2*now);
          mv.forEach(function(g){ g.style.transform=e?'translate('+(e*g._d).toFixed(1)+'px,0)':'none'; });
          cam.style.transform=e&&!small?'scale('+(1+.3*e).toFixed(4)+')':'none';
          if(now>.05) st.classList.add('y-go');
          if(now>.96) R.classList.add('y-end');
        }
        function step(){ raf=0; if(c.dead) return; now=to-now<.004?to:now+(to-now)*.15; set(); if(now<to) raf=requestAnimationFrame(step); }
        c.tick=function(){ if(c.dead||quiet) return; var h=innerHeight, k=(h*.94-st.getBoundingClientRect().top)/(h*.42); to=Math.max(to,Math.min(1,k)); if(now<to&&!raf) raf=requestAnimationFrame(step); };
        c.build=function(){
          if(c.m) c.m.kill(); W=innerWidth; small=phone(); var a=small?ALL.phone:ALL.wide, z=Math.min(W/a.w,innerHeight/a.full,a.most), x0=(W-a.w*z)/2, x=x0+a.man[0]*z, y=a.man[2]*z, big=a.man[1]*z, k=big/TALL, H=Math.round(a.h*z);
          st.style.height=H+'px';
          cam.style.transformOrigin=x+'px 100%';
          function put(t){ return '<g class="y-mv" data-x="'+(x0+t[1]*z)+'"><g transform="translate('+(x0+t[1]*z).toFixed(1)+' '+(t[3]===a.h?H:t[3]*z).toFixed(1)+') scale('+(t[2]*z).toFixed(3)+')">'+THING[t[0]]+'</g></g>'; }
          if(a.man[2]===a.h) y=H;
          cam.innerHTML='<div class="y-w" style="--wx:'+(x+a.win[0]*z)+';--wy:'+(y-a.win[1]*z)+';--ww:'+78*a.win[2]*z+';--wh:'+104*a.win[2]*z+';--u:1"><div class="y-p">'+Site.sky('dawn',1)+'</div></div>'+
            '<svg class="y-s y-back" viewBox="0 0 '+W+' '+H+'">'+a.floors.map(function(f){ return '<path class="y-ln" d="M'+-W+' '+(f*z).toFixed(1)+'H'+2*W+'"/>'; }).join('')+a.set.map(put).join('')+'<g transform="translate('+x+' '+y+') scale('+k+')">'+THING.chair+'<g transform="translate(35 0)">'+THING.crate+'</g></g></svg>'+
            '<div class="y-m"></div><svg class="y-s y-front" viewBox="0 0 '+W+' '+H+'"><g class="y-tea"><path class="y-1" d="M0 0q-3-4 0-8t0-8"/><path class="y-2" d="M5 1q-3-4 0-8t0-8"/></g></svg>';
          mv=all('.y-mv',cam); mv.forEach(function(g){ var d=g.dataset.x-x; g._d=small?(g.dataset.x<W/2?-.8:.8)*W:d*2.6; });
          if(window.Man&&Man.mount){
            c.m=Man.mount(cam.querySelector('.y-m'),{x:x,y:y-23*k,size:big,pose:POSE.rest}); c.m.prop('tea');
            var h=c.m.hand(); cam.querySelector('.y-tea').setAttribute('transform','translate('+(h[0]+2.4*k)+' '+(h[1]-6*k)+') scale('+k*.8+')');
          }
          Site.wire(st); set(); c.tick();
        };
        c.see=function(is){ c.seen=is; st.classList.toggle('y-off',!is); };
        c.kill=function(){ c.dead=true; c.timers.forEach(clearTimeout); clearInterval(c.iv); cancelAnimationFrame(raf); removeEventListener('scroll',c.tick); if(c.m) c.m.kill(); };
        if(!quiet){ addEventListener('scroll',c.tick,{passive:true}); c.iv=setInterval(function(){ if(!c.seen||!c.m) return; c.m.pose(POSE.rest2,800); after(1700,function(){ c.m.pose(POSE.rest,900); }); },8800); }
        st._c=c; return c;
      }
      // Where only words are, he is there too: he stretches beside the thought, and at the very end he sits on the line
      function Alone(st){
        var c={m:null}, end=st.dataset.k==='end';
        c.build=function(){ if(c.m) c.m.kill(); if(window.Man&&Man.mount) c.m=Man.mount(st.querySelector('.y-m'),{x:40*U,y:st.clientHeight,size:TALL*U,pose:end?'sit':'stand'}); c.on=false; };
        c.see=function(is){ st.classList.toggle('y-off',!is); if(is&&c.m&&!c.on&&!quiet){ c.on=true; if(end) c.m.play('swing',{loop:true}); else c.m.play('stretch'); } };
        c.kill=function(){ if(c.m) c.m.kill(); };
        st._c=c; return c;
      }
      all('.y-low').forEach(function(st){ var c=Alone(st); scenes.push(c); c.build(); });
      var last=Last(R.querySelector('.y-all')); scenes.push(last); last.build();

      var io=null;
      if(quiet||!window.IntersectionObserver) R.classList.add('y-still');
      else {
        io=new IntersectionObserver(function(l){ l.forEach(function(e){ e.target._c.see(e.isIntersecting); }); },{rootMargin:'-8% 0px -14% 0px',threshold:.45});
        all('.y-st').forEach(function(st){ io.observe(st); });
      }
      return {
        size:function(){ var u=U, w=wide; unit(); wide=innerWidth; if(Math.abs(u-U)>.004||w!==wide) scenes.forEach(function(c){ c.build(); }); },
        kill:function(){ if(io) io.disconnect(); scenes.forEach(function(c){ c.kill(); }); }
      };
    }
  };
})();

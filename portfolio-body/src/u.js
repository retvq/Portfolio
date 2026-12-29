// Body u, "Put me down".
// A plain list on thin lines, and the little man on the first of them. Take him by the hood, carry him over the list and let go
// where he is needed: he lands, dusts himself off, sits down on the line and gets that project running. It keeps running.
// The lines are strings: they give under him and spring back, and they can throw him up to a line above.
// Everything he does is one of these: on a line, held by you, in the air, hanging from a line, or gone over the edge for a moment.
// Nobody has to touch him: a tap on a name sends him there, and whoever only scrolls finds him dropping in after them.
(function(){

  // <i> is the letter that is broken, b how. t: what was wrong, and what is now. w: this one has a window
  var ROWS=[
    {id:'crm',n:'Real estate CR<i>M</i>',b:'flip',t:'A client’s Salesforce got expensive. I rebuilt the sales screen in Frappe. They took it.',w:1},
    {id:'utildraw',n:'UtilDra<i>w</i>',b:'sag',t:'Every flowchart was drawn by hand. Now you ask, and pick one of three.'},
    {id:'utilpulse',n:'Util<i>P</i>ulse',b:'nod',t:'It counted the hours wrong. Now about a hundred people use it daily.',w:1},
    {id:'rag',n:'Multi-modal R<i>A</i>G',b:'flip',t:'Most document chat skips the tables. This one reads them too.'},
    {id:'meetingiq',n:'Meeting<i>I</i>Q',b:'lean',t:'Nobody read the transcripts. Now everybody gets their own minutes.',w:1},
    {id:'devhack',n:'DevHac<i>k</i>',b:'sag',t:'My college had half-day events. Three of us built a 36-hour one.'},
    {id:'sih',n:'Smart India <i>H</i>ackathon',b:'tip',t:'They were one short, so they put me in. We won.',w:1}
  ];
  var ELSE=[['L&amp;T Finance, for Utilitarian Labs','on-site, now'],['Smart Agro Hackathon 2023','national win'],['Microsoft Season of AI','speaker, twice'],['Three IEEE conferences','host, about 900 people']];

  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function line(){ return '<svg class="uu-s" aria-hidden="true"><path/></svg>'; }
  function row(r){
    var w=project(r.id);
    return '<section class="uu-r'+(r.w?' uu-w':'')+'" data-id="'+r.id+'">'+line()+
      '<h3><button class="uu-n uu-'+r.b+'" aria-label="'+w.n+'" aria-expanded="false">'+r.n+'</button></h3>'+
      '<div class="uu-o"><p>'+r.t+' <button class="uu-m" data-story="'+r.id+'" aria-label="The story of '+w.n+'">The story'+Site.ico.arr+'</button></p>'+
      (r.w?'<div class="uu-k">'+Site.sky(w.sky,0)+'<div class="uu-c" data-pic="'+r.id+'-calm"></div><button class="uu-g" data-story="'+r.id+'" tabindex="-1" aria-hidden="true"></button></div>':'')+
      '</div></section>';
  }

  // ---------- his poses, as twelve angles: lean, head, near arm (2), far arm (2), near leg (3), far leg (3)
  var DEG=180/Math.PI, sin=Math.sin, cos=Math.cos;
  var STAND=[1,0,-4,12,8,14,-3,2,0,6,3,0], SIT=[4,0,24,10,34,12,80,76,-18,72,66,-16];
  var RISE=[4,-10,150,10,162,8,8,12,-34,-12,24,-36], FALL=[6,-4,112,14,124,14,16,20,-20,-6,28,-20], GRAB=[4,-16,170,6,184,-6,10,18,-26,-8,26,-30], TUCK=[24,14,52,60,60,60,96,112,-30,84,104,-30];
  // hanging by the hood is measured from the point that holds him: his hood is pulled up to a peak there, 66 above his hip and 7 behind it
  function pose(a,o){
    var p={lean:a[0],head:a[1],arm:[a[2],a[3]],arm2:[a[4],a[5]],leg:[a[6],a[7],a[8]],leg2:[a[9],a[10],a[11]]}, l=a[0]/DEG;
    if(o==='hood') p.hip=[7*cos(l)-66*sin(l),66*cos(l)+7*sin(l)]; else if(o==='hip') p.hip=[0,0]; else if(o) p.on=o;
    return p;
  }
  function turned(a,r){ var b=a.slice(); b[0]+=r; b[1]+=.45*r; b[2]-=r; b[4]-=r; b[6]-=r; b[8]-=r; b[9]-=r; b[11]-=r; return b; }      // the whole man, turned head over heels
  function leg(t,k,f){ t/=DEG; k=t-k/DEG; f/=DEG; return 21*cos(t)+21*cos(k)+2.6*cos(f)+Math.max(3*sin(f),-7.6*sin(f)); }
  function low(a){ return Math.max(leg(a[6],a[7],a[8]),leg(a[9],a[10],a[11])); }                    // how far his lower foot is under his hip
  function lerp(a,b,k){ return a.map(function(v,i){ return v+(b[i]-v)*k; }); }
  function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }

  BODIES.u={
    n:'Put me down',
    d:'Pick him up and set him down where he is needed.',

    html:function(){
      return '<div class="uu"><header class="uu-t" id="work" data-off="0"><h2>Pick me up.<br>Put me down<br>where it’s broken.</h2><p>Or tap a name. I’ll find my own way.</p></header>'+
        '<div class="uu-l">'+ROWS.map(row).join('')+'</div>'+
        '<div class="uu-b" id="approach" data-off="210">'+line()+'<p class="rv">Once I’m down, I listen first. An hour of that has saved me weeks.</p></div>'+
        '<div class="uu-e">'+line()+'<h3 class="rv">I was also put down here</h3><ul class="rv">'+ELSE.map(function(e){ return '<li><span>'+e[0]+'</span><span>'+e[1]+'</span></li>'; }).join('')+'</ul></div>'+
        '<div class="uu-z">'+line()+'<p class="uu-all">All seven are running.</p><p class="uu-q">Where do you want me next?</p></div>'+
        '<div class="uu-h" aria-hidden="true"></div></div>';
    },

    init:function(R){
      var H=R.querySelector('.uu'), rows=[].slice.call(R.querySelectorAll('.uu-r')), grip=R.querySelector('.uu-h'), quiet=Covers.quiet;
      var lines=[].slice.call(R.querySelectorAll('.uu-s')).map(function(e,i){ return {el:e,path:e.firstChild,row:rows[i]||null,d:0,v:0,load:0,at:0,drawn:-1}; });
      var W=0, S=72, s=.72, m=null, timers=[], order=0, raf=0, prev=0, rest=0;
      var hood=null, shown=false, mode='on', on=0, busy=false, moving=false, touched=false, came=false, jolt=false, left=0;                          // on: the line he belongs to. busy: he is at work or on his way
      var cur=STAND.slice(), P={x:0,y:0,vx:0,vy:0}, A={a:0,v:0}, B={a:0,v:0}, F={x:0,y:0,ox:0,oy:0,tx:0,ty:0}, from=null, held=0, fuss=0, air=null, glued=0;

      function later(f,ms){ var t=setTimeout(function(){ timers.splice(timers.indexOf(t),1); f(); },ms); timers.push(t); return t; }
      function wait(ms){ return new Promise(function(r){ later(function(){ r(true); },ms); }); }
      // one thing after the other. A new order ends the old one
      function then(list){
        var my=++order;
        (function next(k){
          if(my!==order||!list[k]) return;
          var r=list[k](); (r&&r.then?r:wait(typeof r==='number'?r:0)).then(function(){ next(k+1); });
        })(0);
      }

      // ---------- where everything is
      function measure(){
        var r=H.getBoundingClientRect(); W=r.width; S=W>760?96:72; s=S/100;
        lines.forEach(function(l){
          var q=l.el.getBoundingClientRect(), n=l.row&&l.row.querySelector('.uu-n').getBoundingClientRect();
          l.y=q.top-r.top; l.x0=q.left-r.left; l.x1=q.right-r.left; l.w=q.width; l.free=n?n.right-r.left:l.x0; l.bad=n?l.row.querySelector('i').getBoundingClientRect().right-r.left:0; l.drawn=-1; draw(l);
        });
      }
      function dip(l){ var e=clamp(Math.min(l.at-l.x0,l.x1-l.at)/80,0,1); return l.d*e*(2-e); }          // how far it is down under him. Near its ends a string gives less
      function draw(l){
        if(Math.abs(l.d-l.drawn)<.04&&l.drew===l.at) return; l.drawn=l.d; l.drew=l.at;
        var x=clamp(l.at-l.x0,1,l.w-1), d=dip(l), w=l.w-x, f=function(n){ return n.toFixed(1); };
        l.path.setAttribute('d','M0 0C'+f(x*.5)+' 0 '+f(x*.62)+' '+f(d)+' '+f(x)+' '+f(d)+'C'+f(x+w*.38)+' '+f(d)+' '+f(x+w*.5)+' 0 '+f(l.w)+' 0');
        if(l.row){ var c=(l.x0+l.free)/2-l.x0, k=c<x?c/x:(l.w-c)/w; l.row.firstChild.nextSibling.style.transform='translate3d(0,'+(d*k*k*.8).toFixed(2)+'px,0)'; }      // the name hangs from the line
      }
      function spot(l){ return l.row?Math.min(l.free+38,l.x1-12):l.x0+l.w*.78; }                               // where he can sit without his legs in front of the name

      // ---------- the project
      function runs(i){ return rows[i]&&rows[i].classList.contains('on'); }
      function start(i){
        var r=rows[i]; if(!r||runs(i)) return;
        var c=r.querySelector('.uu-c'); if(c){ c.setAttribute('data-cover',c.getAttribute('data-pic')); Site.wire(r); if(ROWS[i].id==='sih'&&(c=c.querySelector('.bar b'))) c.textContent='Smart India'; }
        r.classList.add('on'); r.querySelector('.uu-n').removeAttribute('aria-expanded'); r.querySelector('.uu-n').setAttribute('aria-haspopup','dialog');
        if(rows.every(function(e){ return e.classList.contains('on'); })) H.classList.add('all');
      }
      function wake(i){ rows.forEach(function(r,k){ r.classList.toggle('near',k===i); }); }

      if(quiet){                                                                                      // no motion: everything runs, and he sits there
        measure(); rows.forEach(function(r,i){ start(i); }); grip.remove();
        m=Man.mount(H,{x:spot(lines[0])+30,y:lines[0].y,size:S,dir:-1,pose:'sit'});
        var set=function(){ measure(); m.resize(S); m.place(spot(lines[0])+30,lines[0].y); };
        if(document.fonts) document.fonts.ready.then(function(){ if(m) set(); });
        R.addEventListener('click',tap);
        return {size:set,kill:function(){ R.removeEventListener('click',tap); m.kill(); m=null; }};
      }

      // ---------- the clock: fixed steps of 1/240 of a second for the strings, the pendulum and the flight
      function go(){ if(!raf) raf=requestAnimationFrame(tick); }
      function tick(n){
        raf=0; var dt=prev?Math.min(.05,(n-prev)/1000):.016; prev=n; rest+=dt;
        if(mode==='held') reach();
        for(;rest>=1/240;rest-=1/240) step(1/240);
        if(mode==='held') hanging(dt); else if(mode==='air') flying(dt);
        else if(mode==='on'){ var l=lines[on]; l.at=m.at.x; m.place(l.at,l.y+dip(l)); }
        else if(mode==='hang'&&n>glued){ m.place(m.at.x,lines[on].y+dip(lines[on])); }
        var stir=false; lines.forEach(function(l){ if(Math.abs(l.v)>.6||Math.abs(l.d-l.load)>.05) stir=true; else { l.d=l.load; l.v=0; } draw(l); });
        hold();
        if(mode==='held'||mode==='air'||moving||stir||(mode==='hang'&&n<=glued+40)) go(); else prev=0;
      }
      function hold(){ var a=m.at, y=mode==='held'?a.y-20:mode==='air'?a.y-S*.7:mode==='hang'?a.y-10:a.y-S*1.18; grip.style.transform='translate3d('+(a.x-grip.offsetWidth/2).toFixed(1)+'px,'+y.toFixed(1)+'px,0)'; }
      function step(dt){
        lines.forEach(function(l){ var k=l.load>1?270:760, c=l.load>1?6.6:5; l.v+=((l.load-l.d)*k-l.v*c)*dt; l.d+=l.v*dt; });
        if(mode==='held') swing(dt); else if(mode==='air') fly(dt);
      }
      // his weight is on one line at a time
      function weigh(i,px,x){ lines.forEach(function(l,k){ l.load=k===i?px:0; if(k===i&&x!=null) l.at=x; }); go(); }

      // ---------- held: your finger, his hood, a pendulum
      function lift(e){
        if(mode==='held'||e.button) return; e.preventDefault(); grip.setPointerCapture(e.pointerId); H.classList.add('uu-up'); touched=true;
        var p=m.point('shoulder'), d=m.at.dir, n=m.at.pose; order++; busy=false; moving=false; m.prop(null); m.reach(null); m.look(null);
        P={x:p[0]-7*s*d,y:p[1]-38*s,vx:0,vy:0}; A={a:0,v:0}; B={a:0,v:0};
        cur=from=(mode==='air'||mode==='hang'?FALL:/sit|typ|swing/.test(n)?SIT:STAND).slice();
        F.id=e.pointerId; F.cx=e.clientX; F.cy=e.clientY; var r=H.getBoundingClientRect(); F.x=e.clientX-r.left; F.y=e.clientY-r.top;
        F.ox=P.x-F.x; F.oy=P.y-F.y; F.ty=e.pointerType==='mouse'?-4:-S*1.32;                          // a finger hides what is under it, so he hangs above it
        var l=lines[on]; if(mode==='on'||mode==='hang'){ l.v-=90; } weigh(-1,0);
        held=0; fuss=1; came=false; mode='held'; go();
      }
      function drag(e){ if(mode==='held'&&e.pointerId===F.id){ F.cx=e.clientX; F.cy=e.clientY; } }
      function reach(){                                                                               // the finger in the page, which scrolls slowly at the edge of the screen
        var y=F.cy, h=innerHeight, v=y>h-90?(y-h+90)/90:y<140?(y-140)/80:0; if(v&&held>.25) window.scrollBy(0,clamp(v,-1,1)*7);
        var r=H.getBoundingClientRect(); F.x=F.cx-r.left; F.y=y-r.top;
      }
      function swing(dt){
        var k=Math.exp(-dt*11); F.ox*=k; F.oy=F.ty+(F.oy-F.ty)*k; held+=dt;
        var x=clamp(F.x+F.ox,8,W-8), y=clamp(F.y+F.oy,60,lines[lines.length-1].y+12), w=46, ax=(x-P.x)*w*w-P.vx*2*w, ay=(y-P.y)*w*w-P.vy*2*w;
        P.vx+=ax*dt; P.vy+=ay*dt; P.x+=P.vx*dt; P.y+=P.vy*dt;
        A.v+=(-(2600-clamp(ay,-2600,1900))*sin(A.a)-(clamp(ax,-5200,5200)+2*P.vx)*cos(A.a))/(S*.7)*dt-A.v*2*dt; A.a=clamp(A.a+A.v*dt,-2,2);
        B.v+=((A.a-B.a)*150-B.v*9)*dt; B.a+=B.v*dt;                                                   // legs and arms come after
        fuss+=(Math.min(1,.1+Math.abs(A.v)*.09)-fuss)*dt*(Math.abs(A.v)*.09>fuss?6:.85);
      }
      function hanging(){
        var d=m.at.dir, a=A.a*DEG*d, b=B.a*DEG*d, t=held, k=3+22*fuss, q=clamp(fuss*1.5-.15,0,1), g=t*8.6;
        var c=clamp(fuss*1.3-.2,0,1), to=[6-a,17-a*.35-c*22,b+4+q*40+k*.7*sin(t*6.3),10+k*.4*sin(t*7),b-10-q*34+k*.7*sin(t*5.7+2),12+k*.4*sin(t*6+1),
          b+6+k*.75*sin(g),12+k*.6*(1+sin(g-1.2)),0,b-1+k*.75*sin(g+1.9),17+k*.6*(1+sin(g+.7)),0];
        to[8]=to[6]-to[7]-52; to[11]=to[9]-to[10]-52;                                                // his toes hang
        cur=from&&held<.2?lerp(from,to,held/.2):to;
        var p=pose(cur,'hood'); p.yaw=.3; p.sm=-.15; m.pose(p,0); m.place(P.x,P.y); peak(d,cur[0]/DEG);
        // the line under his feet expects him
        var foot=P.y+110*s, near=-1, i; for(i=0;i<lines.length;i++) if(lines[i].y>foot-16&&P.x>lines[i].x0-20&&P.x<lines[i].x1+20){ near=i; break; }
        var gap=near<0?1:clamp((lines[near].y-foot)/(S*2.6),0,1); lines.forEach(function(l,k){ l.load=k===near?(1-gap)*5:0; if(k===near) l.at=clamp(P.x,l.x0+8,l.x1-8); });
        wake(near);
      }

      // the cloth between the point that holds him and his neck, drawn behind his head
      function peak(d,l){
        var c=cos(l), n=sin(l), f=function(x,y){ return (x*c-y*n).toFixed(1)+' '+(x*n+y*c).toFixed(1); };
        hood.style.display='block'; hood.style.transform='translate3d('+P.x.toFixed(1)+'px,'+P.y.toFixed(1)+'px,0) scale('+(s*d).toFixed(3)+','+s.toFixed(3)+')';
        hood.firstChild.setAttribute('d','M'+f(-1.5,.4)+'Q'+f(-3.4,20)+' '+f(-5,39)+'L'+f(15,39)+'Q'+f(9.5,15)+' '+f(1.7,.2)+'Q'+f(0,-1.8)+' '+f(-1.5,.4)+'Z');
        hood.lastChild.setAttribute('d','M'+f(.1,3)+'Q'+f(.2,12)+' '+f(.6,22));
      }

      // ---------- let go
      var G=1750;
      function drop(e){
        if(mode!=='held'||e&&e.pointerId!==F.id) return; H.classList.remove('uu-up'); hood.style.display='none';
        var l=cur[0]/DEG, d=m.at.dir, x=P.x+d*(7*cos(l)-66*sin(l))*s, y=P.y+(66*cos(l)+7*sin(l))*s, top=-H.getBoundingClientRect().top, v=Math.hypot(P.vx,P.vy);
        // a line right behind him: he holds on to it with one hand
        for(var i=0;i<lines.length;i++) if(v<480&&lines[i].y>P.y+4*s&&lines[i].y<y+16*s&&P.x>lines[i].x0-6&&P.x<lines[i].x1+6) return cling(i,clamp(P.x,lines[i].x0+8,lines[i].x1-8),170);
        var up=Math.sqrt(2*G*Math.max(0,y-top-S*1.5));                                                // never out of the top of the screen
        throwing({x:x,y:y,vx:Math.abs(P.vx)<60?0:clamp(P.vx*.9,-1300,1300),vy:clamp(P.vy*.9,-Math.min(1250,up),500)});
      }
      // a: hip and speed. to: the line he means to reach (else the first one he meets). grab: he reaches it with his hands
      function throwing(a){
        air=a; a.t=0; a.turn=0; if(Math.abs(a.vx)>160&&!a.grab) m.face(a.vx>0?1:-1);
        var x=a.x, y=a.y, v=a.vy, t=0, i, f=0; a.i=-1;
        while(a.i<0&&t<5){                                                                             // where that will end
          t+=1/120; v+=G/120; x+=a.vx/120; f=y+44*s; y+=v/120;
          for(i=0;i<lines.length;i++) if(v>0&&(a.to==null?f<=lines[i].y+1&&y+44*s>lines[i].y:i===a.to&&f<=lines[i].y+1&&y+44*s>lines[i].y)){ a.i=i; a.out=x<lines[i].x0-4?-1:x>lines[i].x1+4?1:0; break; }
        }
        if(a.i<0){ a.i=lines.length-1; a.out=0; a.x=clamp(a.x,lines[a.i].x0+20,lines[a.i].x1-20); a.vx=0; a.y=Math.min(a.y,lines[a.i].y-60); }
        a.T=t; a.roll=a.grab||Math.abs(a.vx)<620&&a.vy>-760||t<.5?0:360; if(a.grab) a.out=0;
        shown=!came&&a.to==null; if(shown) see(a.i,clamp(t*1000+160,440,900));                         // the page goes down with him, not after him
        busy=true; mode='air'; weigh(-1,0); wake(a.out?-1:a.i); m.look(null); go();
      }
      function fly(dt){
        if(!air) return; var a=air, l=lines[a.i], k, f; a.vy+=G*dt; a.x+=a.vx*dt; a.y+=a.vy*dt; a.t+=dt; f=a.y+30*s;
        if(came) for(k=0;k<a.i;k++) if(lines[k].y<=f&&lines[k].y>f-a.vy*dt*1.01){ start(k); lines[k].at=clamp(a.x,lines[k].x0+8,lines[k].x1-8); lines[k].v+=210; }      // he brushes the lines he falls past
        if(a.grab){ if(a.vy>0&&a.y-52*s>=l.y){ air=null; cling(a.i,l.x1-5,110); } return; }
        if(a.vy>0&&a.y+low(cur)*s>=l.y){ air=null; if(a.out) gone(a.i,a.out); else land(a.i,clamp(a.x,l.x0+6,l.x1-6),a.vy); }
      }
      function flying(dt){
        if(!air) return; var a=air, k=1-Math.exp(-dt*(a.t<.12?9:15)), to=a.grab&&a.vy>0?GRAB:a.vy<-120?RISE:FALL, r=a.roll?clamp((a.t/a.T-.08)/.74,0,1):0;
        if(r>.06&&r<.86) to=TUCK; cur=lerp(cur,to,k);
        m.pose(pose(r&&r<1?turned(cur,a.roll*r*r*(3-2*r)):cur,'hip'),0); m.place(a.x,a.y);
      }
      function land(i,x,v){
        var l=lines[i]; mode='on'; on=i; l.at=x; weigh(i,2.4*s/.72,x); l.v+=clamp(v*.36,60,330);
        m.pose(pose(cur),0); m.place(x,l.y+dip(l)); wake(i); go(); if(!came){ if(!shown) see(i); } else if(l.row&&!runs(i)){ jolt=true; later(function(){ start(i); },240); }
        then([function(){ return m.play('land',{into:90,ms:580}); },function(){ work(i); }]);
      }
      // by his hands from line i, then up and over it
      function cling(i,x,ms){
        var l=lines[i]; mode='hang'; on=i; busy=true; air=null; glued=performance.now()+ms+20; weigh(i,4.6*s/.72,x); l.v+=110; wake(i); see(i);
        m.look(null); m.place(x,l.y+1,ms); m.pose('hang1',ms+40);
        then([function(){ return 300; },function(){ m.play('dangling',{ms:240}); return 520; },
          function(){ go(); return m.play('climbon',{ms:1600}); },function(){ mode='on'; weigh(i,2.4*s/.72,x); work(i,true); }]);
      }
      // over the side of the page. A moment of nothing, two hands, and he climbs back in
      function gone(i,side){
        var l=lines[i], x=side>0?l.x1-5:l.x0+5; mode='gone'; m.pose('hang',0); m.place(side>0?W+40:-40,l.y+3); m.face(-side); wake(-1);
        then([function(){ return 620; },function(){ mode='hang'; on=i; glued=performance.now()+640; weigh(i,4.6*s/.72,x); m.play('dangling',{ms:0}); m.place(x,l.y+1,620); return 1000; },
          function(){ go(); return m.play('climbon',{ms:1750}); },function(){ mode='on'; weigh(i,2.4*s/.72,x); work(i,true); }]);
      }

      // what he is about to start should be on the screen: the page goes on just far enough, and only after you moved him
      function see(i,ms){
        var l=lines[i], y=H.getBoundingClientRect().top+l.y, h=innerHeight, room=!l.row?100:l.row.classList.contains('uu-w')?(W>760?300:344):130, d=0;
        if(y+room+20>h) d=Math.min(y+room+20-h,y-160); else if(y<130) d=y-h*.36;
        if(Math.abs(d)>8) Site.glide(scrollY+d,ms||900);
      }

      // ---------- he sees what is wrong, sits down next to the broken letter and kicks it straight with his heel. That starts it
      var BACK=[-7,14,-14,18,-20,22,58,112,-30,74,72,-16], KICK=[-13,12,-24,16,38,12,70,30,10,72,80,-16];
      function work(i,sits){
        var l=lines[i], r=rows[i], fresh=r&&!runs(i), x=spot(l), at=fresh?Math.min(l.bad+30*s,l.x1-6):x, list=[]; jolt=false;
        busy=true; on=i; mode='on';
        function up(){ return m.play('standup',{ms:420}); }
        function to(x){ return function(){ if(Math.abs(m.at.x-x)<4) return 0; m.look(null); moving=true; go(); return m.walk(x,{speed:S*2.6}); }; }
        function down(){ moving=false; m.look(null); m.face(-1); return m.play('sitdown',{ms:480}); }
        if(sits&&Math.abs(m.at.x-at)>4) list.push(function(){ if(fresh) m.look(l.bad,l.y+24); return 260; },up,to(at),down);
        else if(sits) list.push(function(){ m.face(-1); return 160; });
        else list.push(function(){ if(r) m.look(l.bad||l.x0,l.y+30); return m.play('dust',{ms:560,into:100}); },to(at),down);
        if(fresh) list.push(
          function(){ m.look(l.bad,l.y+24); return 200; },
          function(){ return m.pose(pose(BACK,'seat'),210); },
          function(){ return m.pose(pose(KICK,'seat'),85); },
          function(){ start(i); l.at=m.at.x; l.v+=150; go(); return 260; },
          function(){ m.look(null); m.pose('sit',380); return x-at>8?1100:400; });
        if(fresh&&x-at>8) list.push(up,to(x),down);                                                       // then he goes and sits where he hides no letter
        list.push(function(){ moving=false; busy=false; wake(-1); idle(); if(out(on)) follow(); return 0; });
        then(list);
      }

      // ---------- on his own: to a line below he jumps off the end and catches it, a line above throws him up to it
      function send(i){
        if(mode!=='on') return; touched=true; var l=lines[on], t=lines[i], up=[], sits=/sit|typ|swing/.test(m.at.pose); wake(i);
        came=false; if(out(on)) return come(i);
        m.prop(null); m.look(null); busy=true; if(i===on) see(i);
        if(sits&&i===on) return work(i,true);
        if(i===on) return work(i);
        if(sits) up.push(function(){ return m.play('standup',{ms:480}); });
        if(i>on){
          up.push(function(){ moving=true; go(); return m.run(l.x1-4,{speed:S*4.4}); },function(){
            moving=false; var y=l.y-44*s, h=t.y+52*s-y, vy=-330, T=(-vy+Math.sqrt(vy*vy+2*G*h))/G; cur=FALL.slice(); m.face(1); see(i,clamp(T*1000+350,600,1900));
            throwing({x:l.x1-4,y:y,vx:10/T,vy:vy,to:i,grab:true}); return 0; });
        } else {
          up.push(function(){ m.face(spot(t)>m.at.x?1:-1); weigh(on,17,m.at.x); return m.pose('crouch',260); },function(){ return 90; },function(){
            var y=l.y-40*s, h=l.y-t.y+S*.55, vy=-Math.sqrt(2*G*h), T=(-vy+Math.sqrt(2*G*(S*.55)))/G; cur=RISE.slice(); l.v=-420; see(i,clamp(T*1000,500,950));
            throwing({x:m.at.x,y:y,vx:(spot(t)-m.at.x)/T,vy:vy,to:i}); return 0; });
        }
        then(up);
      }
      // from the top of the screen
      function come(i){
        var l=lines[i], y=-H.getBoundingClientRect().top; order++; m.prop(null); m.look(null); left=0; moving=false; came=true; cur=FALL.slice();
        m.face(-1); throwing({x:spot(l),y:Math.min(y+S*.2,l.y-160),vx:0,vy:640,to:i});
      }
      function bar(){ return (W>760?78:60)+S+8; }                                                      // the top bar, and him under it
      function out(i){ var y=H.getBoundingClientRect().top+lines[i].y; return y<bar()||y>innerHeight-12; }
      // whoever scrolls on is not left alone: he drops in on the next line that needs him
      function follow(){
        if(mode!=='on') return; if(!out(on)){ left=0; return; }
        var top=H.getBoundingClientRect().top, h=innerHeight, best=-1, b=1e9;
        lines.forEach(function(l,i){ var y=top+l.y, c=Math.abs(y-h*.38)+(l.row&&runs(i)?h:0)-(l.row&&!runs(i)&&l.row.classList.contains('uu-w')&&y<h*.6?h*.2:0); if(y>bar()+6&&y<h*.9&&c<b){ b=c; best=i; } });
        if(best<0) return; start(on); lines.forEach(function(l,k){ if(l.row&&k<best&&top+l.y<bar()-S) start(k); }); come(best);      // where he was, and where you came by, it runs
      }

      // ---------- nobody touches him: he waves, and holds up his arms
      var UP={lean:-3,head:-20,yaw:.12,arm:[164,8],arm2:[194,-8],leg:[2,2,-24],leg2:[-3,2,-24],sm:1}, UP0={lean:-1,head:-18,yaw:.12,arm:[156,12],arm2:[200,-12],leg:[2,2,0],leg2:[-3,2,0],sm:1}, asks=0, ask=0;
      function idle(){ clearTimeout(ask); if(touched||asks>2) return; ask=later(please,asks?4200:700); }
      function please(){
        if(touched||mode!=='on'||busy) return; if(out(on)) return idle(); asks++;
        if(asks>2) return then([function(){ m.look(m.at.x,m.at.y-S); return m.pose('shrug',300); },function(){ return 800; },function(){ m.look(null); work(on); return 0; }]);      // then he starts by himself
        then([function(){ m.look(m.at.x,m.at.y-S); if(asks>1) return 200; m.play('waving',{ms:260}); return 1500; },
          function(){ return m.pose(UP0,300); },function(){ return m.pose(UP,170); },function(){ return m.pose(UP0,170); },function(){ return m.pose(UP,170); },function(){ return m.pose(UP0,200); },
          function(){ return 700; },function(){ m.look(null); m.pose('stand',360); idle(); return 0; }]);
      }

      function tap(e){
        var b=e.target.closest('.uu-n'); if(!b) return; var i=rows.indexOf(b.closest('.uu-r'));
        if(runs(i)) Story.open(ROWS[i].id,b); else send(i);
      }

      measure();
      hood=document.createElementNS('http://www.w3.org/2000/svg','svg'); hood.setAttribute('class','uu-p'); hood.setAttribute('aria-hidden','true'); hood.innerHTML='<path/><path/>'; H.appendChild(hood);
      m=Man.mount(H,{x:Math.max(spot(lines[0]),W*.6),y:lines[0].y,size:S,dir:-1,pose:'stand'});
      weigh(0,2.4*s/.72,m.at.x); lines[0].d=lines[0].load; hold();
      if(document.fonts) document.fonts.ready.then(function(){ if(m&&mode==='on'){ measure(); go(); } });
      grip.addEventListener('pointerdown',lift); grip.addEventListener('pointermove',drag); grip.addEventListener('pointerup',drop); grip.addEventListener('pointercancel',drop);
      grip.addEventListener('contextmenu',function(e){ e.preventDefault(); });
      R.addEventListener('click',tap);
      var io=new IntersectionObserver(function(l){ if(l[l.length-1].isIntersecting){ io.disconnect(); if(!asks) idle(); } },{rootMargin:'0px 0px -30% 0px'}); io.observe(lines[0].el);
      var calm=0;

      return {
        frame:function(n){
          if(mode==='on'&&out(on)){ left=left||n; clearTimeout(calm); if(n-left>600) follow(); else calm=setTimeout(follow,130); } else left=0;
        },
        size:function(){ if(mode==='held') return; measure(); m.resize(S); if(mode==='on'){ var l=lines[on]; m.place(clamp(m.at.x,l.x0+6,l.x1-6),l.y); } go(); },
        kill:function(){ order++; cancelAnimationFrame(raf); raf=1; clearTimeout(calm); io.disconnect(); timers.slice().forEach(clearTimeout); R.removeEventListener('click',tap); mode='off'; m.kill(); m=null; }
      };
    }
  };
})();

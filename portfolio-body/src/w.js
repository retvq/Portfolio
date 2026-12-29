// Body w, "Wet paint".
// Every project begins as an empty window: a thin outline on paper. The little man hangs in front of it on a painter's cradle, a plank
// on two ropes over the upper edge, and paints its sky while you scroll. One pass of his roller, one lane of sky, from side to side.
//
//   s        the one number behind everything: how far along his way he is, in pixels of walking. Scrolling gives the number he should be at
//            (aim), he follows as fast as a small man can (frame). Where he stands, where the roller is, how low the plank hangs and what is
//            painted are all read from s (where, draw), so the wet edge is always under the roller, and backwards is exactly forwards.
//   way      his places from top to bottom: a window with n lanes, or a seat where he only sits. Between two places the cradle is let down
//   stroke   one lane as a finished picture: rough ends, the grain of the roller, the painted sky in it. Made once, then only uncovered
(function(){
  // the four he paints: project, sky, which picture, the one sentence
  var JOBS=[
    {id:'utilpulse',sky:'day',cover:'utilpulse-calm',n:'UtilPulse',t:'About a hundred people let it count their working&nbsp;day.'},
    {id:'meetingiq',sky:'dusk',cover:'meetingiq-calm-b',n:'MeetingIQ',t:'It takes the minutes. You can look out of the&nbsp;window.'},
    {id:'crm',sky:'gold',cover:'crm-calm',n:'Real estate CRM',t:'A property firm asked if it could leave Salesforce. I&nbsp;built the answer and they took&nbsp;it.'},
    {id:'sih',sky:'night',cover:'sih-calm-b',n:'Smart India Hackathon',t:'Somebody fell ill, I filled in, and we won the national&nbsp;final.'}
  ];
  // the three that were done before you came
  var DRY=[['utildraw','UtilDraw','dawn'],['devhack','DevHack','dusk'],['rag','Multi-modal RAG','white']];
  var WET={day:'#4A9BD8',white:'#9CCBEC',dawn:'#CFC6E6',gold:'#EFCB7C',dusk:'#9A7CC0',night:'#223A78'};      // the paint in the roller
  var CUP={on:'seat',lean:1,head:-6,arm:[38,112],arm2:[34,12],leg:[80,76],leg2:[72,62]}, HELD={on:'seat',lean:5,arm:[34,64],arm2:[34,12],leg:[80,70],leg2:[72,68]};      // tea, sitting
  var PAD=22, LOW=46, OVER=12;      // the paint may leave the window: at the sides, at the foot (drips), and how far two lanes overlap

  function job(j,i){
    return '<section class="w-job w-'+j.id+'"><div class="w-track"><div class="w-stick"><div class="w-f"><canvas class="w-c" aria-hidden="true"></canvas><div class="w-m" data-cover="'+j.cover+'"></div></div>'+
      '<div class="w-t"><h3 class="w-n"><button data-story="'+j.id+'">'+j.n+'</button></h3><p class="w-p">'+j.t+'</p></div></div></div></section>';
  }
  var ROLL='<svg class="w-roll" aria-hidden="true"><g class="w-arm"><path class="w-wire"/><path class="w-grip"/></g><rect class="w-nap" rx="4"/><path class="w-hi"/><path class="w-cap"/></svg>';

  BODIES.w={
    n:'Wet paint',
    d:'Blank windows. He paints the skies in as you scroll.',

    html:function(){
      return '<div class="w">'+
        '<section class="w-open" id="work" data-off="0"><h2 class="w-h">You’re early.</h2><p class="w-p">'+(Covers.quiet?'The paint is still wet. Please don’t lean on&nbsp;anything.':'The skies aren’t painted yet. Keep scrolling and I’ll get on with&nbsp;it.')+'</p></section>'+
        job(JOBS[0],0)+job(JOBS[1],1)+
        '<section class="w-say" id="approach"><div class="w-seat" data-does="tea"></div><h2 class="w-h">I start with the worst&nbsp;wall.</h2><p class="w-p">Whatever is most likely to go wrong goes first, while there is time to fix&nbsp;it.</p></section>'+
        job(JOBS[2],2)+job(JOBS[3],3)+
        '<section class="w-dry"><div class="w-seat"></div><h2 class="w-h">Already dry.</h2><ul>'+DRY.map(function(d){ return '<li class="w-n"><button data-story="'+d[0]+'"><canvas class="w-s" data-s="'+d[2]+'" aria-hidden="true"></canvas><span>'+d[1]+'</span></button></li>'; }).join('')+'</ul></section>'+
        '<section class="w-now"><div class="w-seat" data-does="type"></div><h3 class="w-n">My day job is at L&amp;T&nbsp;Finance</h3><p class="w-p">On-site, for Utilitarian&nbsp;Labs.</p></section>'+
        '<section class="w-end"><h3 class="w-n">Two national wins so&nbsp;far</h3><p class="w-p">Smart Agro came first, in&nbsp;2023. I’ve also spoken twice at Microsoft Season of&nbsp;AI and hosted three IEEE&nbsp;conferences.</p>'+
          '<div class="w-seat w-last"></div><p class="w-sign">Dry by Monday.</p></section>'+
        '<div class="w-cr" aria-hidden="true"><i class="w-r"></i><i class="w-r w-r2"></i><i class="w-hook"></i><i class="w-hook w-r2"></i><div class="w-deck">'+ROLL+'<i class="w-plank"></i><div class="w-man"></div></div></div>'+
      '</div>';
    },

    init:function(root){
      var quiet=Covers.quiet, box=root.querySelector('.w'), cr=root.querySelector('.w-cr'), deck=root.querySelector('.w-deck'), roll=root.querySelector('.w-roll');
      function all(q,r){ return [].slice.call((r||root).querySelectorAll(q)); }
      var ropes=all('.w-r'), hooks=all('.w-hook'), arm=roll.querySelector('.w-arm'), nap=roll.querySelector('.w-nap'), sign=root.querySelector('.w-sign');
      var dpr=Math.min(2,window.devicePixelRatio||1), size=72, OM=40, RIDE=460, SPEED=560, FIN=.46, dead=false, timers=[];
      var met=0, way=[], s=0, to=0, v=0, prev=0, host=null, hung=null, mood='', since=0, naps=0, wake=0;
      function clamp(k,a,b){ return k<a?a:k>b?b:k; }
      function soft(k){ k=clamp(k,0,1); return k*k*(3-2*k); }
      function later(f,ms){ var t=setTimeout(function(){ if(!dead) f(); },ms); timers.push(t); return t; }

      // his places, in the order of the page
      all('.w-track,.w-seat').forEach(function(e){
        var f=e.querySelector('.w-f');
        way.push(f?{e:e,f:f,c:f.querySelector('canvas'),job:JOBS[way.filter(function(p){ return p.f; }).length],lanes:null,d:-1,drips:[]}:{e:e,f:null,does:e.getAttribute('data-does')});
      });
      function measure(){
        var small=innerWidth<761, p, i; size=small?72:96; OM=Math.round(size*.54); RIDE=size*6.4; SPEED=size*8; FIN=small?.46:.6;
        var side=1, at=0;                                    // the side he starts from: where he ended before
        for(i=0;i<way.length;i++){
          p=way[i]; p.s0=at; p.side=side;
          p.w=p.e.clientWidth; p.r0=9; p.r1=p.w-9;
          if(p.f){
            p.h=p.f.offsetHeight; p.n=3; p.lane=p.h/p.n; p.t=parseFloat(getComputedStyle(p.f.parentNode).top)||0; p.extra=p.e.offsetHeight-p.f.parentNode.offsetHeight;
            p.run=p.r1-p.r0; p.low=p.lane*.8; p.len=p.n*p.run+(p.n-1)*p.low; if(p.n%2) side=-side;
            if(!p.img) load(p); else if(p.bw!==p.w||p.bh!==p.h) build(p);
          } else { p.h=p.e.offsetHeight; p.len=0; }
          at=p.s1=p.s0+p.len; at+=RIDE;
        }
        var l=way[0].lane;                                   // the roller: one lane long, standing on the plank
        nap.setAttribute('x',-7); nap.setAttribute('width',14); nap.setAttribute('y',-l-5); nap.setAttribute('height',l+3);
        roll.querySelector('.w-hi').setAttribute('d','M-2.6 '+(-l+2)+'V'+(-12)); roll.querySelector('.w-cap').setAttribute('d','M-3 '+(-l-7.4)+'H3');
        hy=-size*.61; arm.firstChild.setAttribute('d','M0 '+(-l-7)+'H-13V'+hy+'H-20'); arm.lastChild.setAttribute('d','M-20 '+hy+'H'+(-(OM-4)));
        all('.w-s').forEach(swatch);
      }
      var hy=-44;

      // ---------- where everything is when he has come as far as s
      function where(s){
        var i=0, p, o={}; while(i<way.length-1&&s>=way[i+1].s0) i++;
        p=way[i]; o.p=p; o.i=i;
        if(!p.f||s>=p.s1){                                   // on a seat, at the end of a window, or being let down to the next place
          var side=p.f?(p.n%2?-p.side:p.side):p.side, q=way[i+1], e=q&&s>p.s1?(s-p.s1)/(q.s0-p.s1):0;
          o.side=side; o.R=side>0?p.r0:p.r1; o.M=side>0?p.r0+OM:p.r1-OM; o.ride=e; o.y=p.h; o.walk=false; o.face=side;
          if(e>0&&q){ o.q=q; o.e=soft(e); }
          return o;
        }
        var d=s-p.s0, unit=p.run+p.low, j=Math.min(p.n-1,Math.floor(d/unit)), r=d-j*unit, dir=p.side*(j%2?-1:1);
        o.j=j; o.dir=dir; o.y=(j+1)*p.lane; o.face=dir; o.ride=0;
        if(r<=p.run){
          o.R=dir>0?p.r0+r:p.r1-r;
          o.M=dir>0?clamp(o.R-OM,p.r0+OM,p.r1-OM):clamp(o.R+OM,p.r0+OM,p.r1-OM);
          o.walk=r>2*OM; o.r=r;
        } else {                                             // the end of a lane: he turns round and lets the plank down
          var k=(r-p.run)/p.low; o.r=p.run; o.R=dir>0?p.r1:p.r0; o.M=dir>0?p.r1-OM:p.r0+OM; o.y+=soft(k)*p.lane; if(k>.25) o.face=-dir;
        }
        return o;
      }

      // ---------- where the page says he should be
      function aim(){
        var H=innerHeight, k=0, i, t=way.map(function(p){ return p.e.getBoundingClientRect().top; });
        function foot(q,i){ return q.f?q.f.getBoundingClientRect().bottom:t[i]+q.h; }
        for(i=1;i<way.length;i++) if(t[i]<H*(way[i].f?.63:.69)||(k===i-1&&foot(way[k],k)<165&&t[i]+(way[i].f?way[i].lane:way[i].h)<H*.97)) k=i;
        var p=way[k]; if(!p.f) return p.s0;
        var a=k?H*.54:Math.min(H*.47,way[0].e.offsetTop); return p.s0+clamp((a-t[k])/(a-p.t+p.extra*FIN),0,1)*p.len;
      }

      // ---------- the paint
      function load(p){
        if(p.wait) return; p.wait=1; var im=new Image();
        im.onload=function(){ if(dead) return; p.img=im; build(p); p.d=-1; Site.kick(); };
        im.src='sc/'+p.job.sky+(p.w<p.h?'-p':'-w')+'.webp';
      }
      function sheet(w,h){ var c=document.createElement('canvas'); c.width=Math.ceil(w*dpr); c.height=Math.ceil(h*dpr); var g=c.getContext('2d'); g.scale(dpr,dpr); c.g=g; return c; }
      var grain=null;
      function nubs(){                                       // the nap of the roller: small places it did not wet
        if(grain) return grain; var c=document.createElement('canvas'), r=Covers.rnd(77), g, i; c.width=c.height=220; g=c.getContext('2d');
        for(i=0;i<1500;i++){ g.globalAlpha=.15+r()*.6; g.beginPath(); g.ellipse(r()*220,r()*220,.5+r()*1.3,.4+r()*.8,0,0,7); g.fill(); }
        return grain=c;
      }
      function build(p){
        p.bw=p.w; p.bh=p.h; p.d=-1; var w=p.w+2*PAD, im=p.img, h=p.h+PAD+LOW, k=Math.max(w/im.width,h/im.height), ix=(p.w-im.width*k)/2, iy=-PAD+(h-im.height*k)*.4, j;
        p.c.width=Math.ceil(w*dpr); p.c.height=Math.ceil((p.h+PAD+LOW)*dpr); p.lanes=[]; p.drips=[];
        for(j=0;j<p.n;j++) p.lanes.push(stroke(p,j,w,k,ix,iy));
        // two slow drips: one that the next lane paints over, and one that stays below the window
        [[Math.max(0,p.n-3),.3,22],[p.n-1,.78,29],[p.n-1,.62,13]].forEach(function(a,i){
          var x=p.r0+(p.run)*a[1], y=(a[0]+1)*p.lane, px=[74,155,216]; try{ px=p.lanes[a[0]].g.getImageData(Math.round((x+PAD)*dpr),Math.round((p.lane+OVER-8)*dpr),1,1).data; }catch(e){}
          p.drips.push({j:a[0],x:x,y:y,max:a[2],l:quiet?a[2]:0,w:i===1?3.4:2.6,c:'rgb('+Math.round(px[0]*.93)+','+Math.round(px[1]*.95)+','+Math.round(px[2]*.97)+')'});
        });
      }
      function stroke(p,j,w,k,ix,iy){
        var h=p.lane+2*OVER, c=sheet(w,h), g=c.g, r=Covers.rnd(31+j*17+p.job.id.length*131), y, i;
        var rough=p.rough||1; function noise(n,a){ a*=rough; var l=[]; for(var q=0;q<=n+1;q++) l.push((r()-.5)*2*a); return function(t){ var f=t*n, b=Math.floor(f), e=f-b; e=e*e*(3-2*e); return l[b]+(l[b+1]-l[b])*e; }; }
        var a1=noise(5,5), a2=noise(26,2.6), a3=noise(44,1), b1=noise(5,5), b2=noise(26,2.6), b3=noise(44,1), t1=noise(8,3.2), t2=noise(90,.7), u1=noise(8,3.2), u2=noise(90,.7);
        g.fillStyle='#000';
        // the body, its two long edges a little uneven
        g.beginPath(); g.moveTo(PAD+p.r0+10,h/2);
        for(i=0;i<=130;i++) g.lineTo(PAD+p.r0+10+i/130*(p.run-20),OVER-7.4-t1(i/130)-t2(i/130));
        for(i=130;i>=0;i--) g.lineTo(PAD+p.r0+10+i/130*(p.run-20),h-OVER+7.4+u1(i/130)+u2(i/130));
        g.fill();
        // its two ends, hair by hair: here and there a few hairs go on after the others have run dry
        for(y=OVER-7;y<h-OVER+7;y+=1){
          var t=y/h, z=Math.min(1,Math.min(y-OVER+7,h-OVER+7-y)/9), l=3+a1(t)+a2(t)+r()*2.4+Math.max(0,a3(t)-.45)*20*r()-(1-z)*9, e=3+b1(t)+b2(t)+r()*2.4+Math.max(0,b3(t)-.45)*20*r()-(1-z)*9;
          g.fillRect(PAD+p.r0-l,y,l+14,1.5); g.fillRect(PAD+p.r1-14,y,e+14,1.5);
        }
        // and a few loose threads of paint along the edges
        for(i=0;i<(p.rough?3:16);i++) g.fillRect(PAD+p.r0+r()*p.run*(p.rough?.5:.9),(i%2?OVER-9.6-r()*2:h-OVER+8.6+r()*2),10+r()*46,.6+r()*.7);
        // the grain of the roller, thicker where a stroke begins and ends
        g.globalCompositeOperation='destination-out'; var pt=g.createPattern(nubs(),'repeat');
        g.fillStyle=pt; g.globalAlpha=.17; g.fillRect(0,0,w,h);
        [[0,1],[w,-1]].forEach(function(s){ for(i=0;i<5;i++){ g.globalAlpha=.24; g.fillRect(s[1]>0?0:w-PAD-14-i*11,0,PAD+14+i*11,h); } });
        g.fillStyle='#000';
        for(i=0;i<22;i++){ g.globalAlpha=.04+r()*.11; g.fillRect(PAD+r()*p.w,OVER+r()*(h-2*OVER),30+r()*p.w*.5,.6+r()*.9); }
        g.globalAlpha=1; g.globalCompositeOperation='source-in';
        g.drawImage(p.img,PAD+ix,OVER-j*p.lane+iy,p.img.width*k,p.img.height*k);
        // where two lanes lie on each other there is a little more paint
        if(j){ g.globalCompositeOperation='source-atop'; var lg=g.createLinearGradient(0,OVER-6,0,OVER+7); lg.addColorStop(0,'rgba(11,46,99,.05)'); lg.addColorStop(1,'rgba(11,46,99,0)'); g.fillStyle=lg; g.fillRect(0,OVER-8,w,16); }
        return c;
      }
      // the small dry ones: one pass each
      function swatch(c,i){
        var w=c.clientWidth, h=c.clientHeight, im=new Image(); if(!w||c.bw===w) return; c.bw=w;
        im.onload=function(){
          if(dead) return; var W0=w-2*PAD, H0=h-2*OVER, k=Math.max(w/im.width,h/im.height), p={w:W0,h:H0,lane:H0,r0:3,r1:W0-3,run:W0-6,img:im,job:{id:DRY[i][0]},rough:.8}, L=stroke(p,0,w,k,(W0-im.width*k)/2,-OVER+(h-im.height*k)*.34);
          c.width=L.width; c.height=L.height; c.getContext('2d').drawImage(L,0,0);
        };
        im.src='sc/'+c.getAttribute('data-s')+'-w.webp';
      }
      // what is painted when he is d along in this window. Returns true while a drip still runs
      function draw(p,d,dt){
        var g=p.c.getContext('2d'), w=p.w+2*PAD, h=p.lane+2*OVER, unit=p.run+p.low, j, runs=false, i, u;
        p.drips.forEach(function(q){
          var j0=q.j, dir=p.side*(j0%2?-1:1), past=d-j0*unit-(dir>0?q.x-p.r0:p.r1-q.x)-26, want=past>0?q.max*Math.min(1,past/40):0;
          if(quiet) want=d>0?q.max:0;
          if(q.l<want){ q.l=Math.min(want,q.l+dt*(3+(want-q.l)*.7)); runs=true; } else if(q.l>want) q.l=want;
        });
        if(p.d===d&&!runs&&!p.ran) return false; p.d=d; p.ran=runs;
        g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,p.c.width,p.c.height); if(d<=0) return runs;
        g.setTransform(dpr,0,0,dpr,0,0);
        for(j=0;j<p.n;j++){
          u=d-j*unit; if(u<=0) break;
          var y=PAD+j*p.lane-OVER, dir=p.side*(j%2?-1:1), L=p.lanes[j];
          if(u>=p.run) g.drawImage(L,0,y,L.width/dpr,L.height/dpr);
          else {
            var x=PAD+(dir>0?p.r0+u:p.r1-u), a=dir>0?0:x, b=dir>0?x:w, sx=Math.round(a*dpr), sw=Math.round((b-a)*dpr); if(sw<1) continue;
            g.drawImage(L,sx,0,sw,L.height,sx/dpr,y,sw/dpr,L.height/dpr);
            // still wet: it shines behind the roller
            g.save(); g.globalCompositeOperation='source-atop'; g.beginPath(); g.rect(a,y+OVER-9.5,b-a,p.lane+19); g.clip();
            var lg=g.createLinearGradient(x,0,x-dir*Math.min(150,u+30),0); lg.addColorStop(0,'rgba(255,255,255,.30)'); lg.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=lg; g.fillRect(a,y,b-a,h); g.restore();
          }
          for(i=0;i<p.drips.length;i++){ var q=p.drips[i]; if(q.j!==j||q.l<1) continue; drip(g,PAD+q.x,PAD+q.y+1,q.l,q.w,q.c); }
        }
        return runs;
      }
      function drip(g,x,y,l,w,c){
        g.fillStyle=c; g.beginPath(); g.moveTo(x-w*1.5,y-1); g.quadraticCurveTo(x-w*.5,y+1,x-w*.42,y+l*.45); g.lineTo(x-w*.55,y+l-w*.6); g.arc(x,y+l-w*.4,w*.62,Math.PI*.95,Math.PI*.05,true); g.lineTo(x+w*.42,y+l*.45); g.quadraticCurveTo(x+w*.5,y+1,x+w*1.5,y-1); g.fill();
      }

      // ---------- the man
      var m=null, pose='', fast=false, grip=null;
      function strike(n,ms){ if(pose!==n){ pose=n; m.pose(n,ms); } }
      function turnArm(o,k){ var f=clamp((o.R-o.M)/OM,-1,1), x=f*(.34+.66*k); arm.style.transform='scaleX('+(Math.abs(x)<.04?.04:x).toFixed(3)+')'; return f; }
      function hold(o,dt){
        var f, a, b;
        if(!grip){ var p=m.hand(), q=m.hand(true); grip={k:0,a:[p[0]-o.M,p[1]],b:[q[0]-o.M,q[1]]}; }
        grip.k=Math.min(1,grip.k+dt*7.5); var k=soft(grip.k); arm.classList.remove('w-idle'); f=turnArm(o,k); a=[f*size*.17,hy]; b=[f*size*.25,hy];
        m.reach({near:[o.M+grip.a[0]+(a[0]-grip.a[0])*k,grip.a[1]+(a[1]-grip.a[1])*k],far:[o.M+grip.b[0]+(b[0]-grip.b[0])*k,grip.b[1]+(b[1]-grip.b[1])*k]});
        return grip.k<1;
      }
      function drop(o){ grip=null; m.reach(null); arm.classList.add('w-idle'); turnArm(o,0); }
      // when nothing moves: first a look at the work, then tea or a seat
      var idle=0;
      function quietly(o){
        clearTimeout(idle); mood='look'; strike('stand',260);
        var p=o.p, end=!p.f||s>=p.s1-1; if(end) drop(o); m.face(end?o.side:o.R>o.M?1:-1);
        if(end&&p.f) m.look(p.w/2,-p.h*.4); else m.look(o.M-o.face*60,-size*1.7);
        idle=later(function(){
          if(end||naps%2){ mood='sit'; pose='sit'; drop(o); if(end) m.face(o.side); m.play('sitdown'); if(p.does==='type') idle=later(function(){ pose='typing'; m.look(null); m.prop('laptop'); m.play('typing'); },1000);
            if(p.does==='tea') idle=later(function cup(){ var drink=pose!=='cup'; if(pose==='sit') m.prop('tea'); pose=drink?'cup':'held'; m.pose(drink?CUP:HELD,520); m.look(null); idle=later(cup,drink?1500:3000); },1500); }
          else { mood='tea'; drop(o); m.look(null); m.prop('tea'); strike('sip',420); idle=later(function sip(){ if(mood!=='tea') return; strike(pose==='sip'?'stand':'sip',420); idle=later(sip,pose==='sip'?1500:2300); },1700); }
          naps++;
        },end?620:1700);
      }
      // he is called back to work: up first, then on
      function up(){
        clearTimeout(idle); m.look(null); m.prop(null);
        if(mood==='sit'){ m.play('standup',{ms:300,into:60}); pose='stand'; wake=performance.now()+210; }
        mood='';
      }

      function show(o,dt){
        var p=o.p, y=o.y, a=0, h=p.f||p.e;
        if(o.q){                                             // between two places: from the foot of one to the first lane of the next
          var q=o.q, off=q.e.getBoundingClientRect().top-(p.f?p.e.getBoundingClientRect().bottom-p.h:p.e.getBoundingClientRect().top), y1=off+(q.f?q.lane:q.h);
          y=p.h+(y1-p.h)*o.e; a=y-size*1.3;                    // on the way only a short end of rope shows above the plank: never a rope through words
          a=o.ride<.5?a*soft(o.ride/.14):a+(off-a)*soft((o.ride-.86)/.14);
          if(o.ride>.86){ h=q.f||q.e; y-=off; a-=off; }
        }
        if(h!==host){ host=h; h.appendChild(cr); }
        deck.style.transform='translate3d(0,'+y.toFixed(2)+'px,0)';
        ropes.forEach(function(r){ r.style.transform='translate3d(0,'+a.toFixed(1)+'px,0) scaleY('+((y-a)/1000).toFixed(4)+')'; });
        hooks.forEach(function(k){ k.style.transform='translate3d(0,'+a.toFixed(1)+'px,0)'; });
        cr.classList.toggle('w-free',!!(!p.f||(o.q&&o.ride>.02&&!(o.q.f&&o.ride>.95))));      // no edge up there to hang a hook on
        sign.classList.toggle('w-in',quiet||(o.q||p)===way[way.length-1]&&(!o.q||o.ride>.94));
        roll.style.transform='translate3d('+o.R.toFixed(2)+'px,0,0)';
        var c=o.q&&o.ride>.5?o.i+1:o.i; while(c&&!way[c].job) c--; var col=way[c].job; if(col!==hung){ hung=col; nap.style.fill=WET[col.sky]; }
      }

      function act(o,dir,dt){
        var f=o.face*(o.walk||o.r<way[0].run?dir:1);
        m.place(o.M,0);
        if(o.walk&&!o.q){
          fast=Math.abs(v)>size*(fast?4.4:5.8);
          if(fast){ pose='run'; m.face(f); m.scrub('run',o.M*f/(1.18*size)+8); }
          else { if(pose!=='walk'){ pose='walk'; m.face(f); } m.stride(o.M); }
        }
        else { strike('stand',160); m.face(o.q||!o.p.f?o.side:f); }
        return hold(o,dt);
      }

      // the monitor comes on with the last stroke, and goes off with it
      function lamp(p){
        var on=p.d>=p.len-1&&!!p.lanes; if(p.on===on) return; p.on=on; p.f.classList.toggle('w-on',on);
        var w=p.f.querySelector('.win'); if(w){ Covers.hold(w,!on); if(on&&!quiet) Covers.at(w,0); }
      }

      measure();
      s=to=quiet?way[0].s1:aim();
      var first=where(s); show(first,0);
      m=Man.mount(root.querySelector('.w-man'),{x:first.M,y:0,size:size,dir:1,pose:'sit'}); pose='sit'; mood='sit'; turnArm(first,0);
      later(function(){ way.forEach(function(p){ if(p.f){ p.on=null; lamp(p); } }); },0);

      function frame(n,film){
        var dt=film!=null?.016:prev?Math.min(.05,(n-prev)/1000):.016, more=false; prev=n;
        if(quiet){ still(); return false; }
        to=aim();
        if(!met&&way[0].e.getBoundingClientRect().top<innerHeight*.64){ met=1; later(function(){ met=2; Site.kick(); },420); }
        if(met===2){ met=3; if(mood==='sit'&&s<1) up(); }
        var lag=to-s, far=Math.abs(lag), go=far>1.2, d0=s;
        if(go&&(mood==='sit'||mood==='tea'||mood==='look')) up();
        var ready=grip&&grip.k>=1;
        if(n<wake){ v*=.8; more=true; }
        else if(go&&!ready){ v=0; more=true; }                // he takes the handle first, then the roller moves
        else {
          var want=Math.min(far*5.5,SPEED+Math.max(0,far-SPEED*1.1)*5)*(lag<0?-1:1); v+=(want-v)*Math.min(1,dt*11);
          if(!go&&Math.abs(v)<SPEED*.05){ s=to; v=0; } else { s+=v*dt; if((to-s)*lag<0){ s=to; v=0; } }
        }
        var o=where(s); show(o,dt);
        way.forEach(function(p){ if(!p.f||!p.lanes) return; var d=clamp(s-p.s0,0,p.len); if(draw(p,d,dt)) more=true; lamp(p); });
        if(Math.abs(s-d0)>.02){ act(o,s>=d0?1:-1,dt); since=0; more=true; if(film==null&&m._tick) m._tick(n,1); }      // drawn now: he and the roller are never a frame apart
        else if(n>=wake&&go&&!ready){ m.place(o.M,0); strike('stand',120); m.face(o.R>o.M?1:-1); hold(o,dt); since=0; }
        else if(n>=wake&&!mood){ if(act(o,1,dt)) since=0; since+=dt; if(since>.22) quietly(o); else more=true; }
        return more||go;
      }
      // no motion: every sky is painted, and he sits at the foot of the window you look at
      function still(){
        way.forEach(function(p){ if(p.f&&p.lanes){ draw(p,p.len,.016); lamp(p); } });
        var k=0; way.forEach(function(p,i){ if(p.e.getBoundingClientRect().top<innerHeight*.6) k=i; });
        var o=where(way[k].s1); show(o); m.place(o.M,0); m.face(o.side); strike('sit',0); turnArm(o,0);
      }

      // the window itself opens the story too
      function tap(e){ var f=e.target.closest('.w-f'); if(f){ var b=f.closest('.w-job').querySelector('[data-story]'); Story.open(b.getAttribute('data-story'),b); } }
      box.addEventListener('click',tap);

      return {
        frame:frame,
        size:function(){ var i=0, k; while(i<way.length-1&&s>=way[i+1].s0) i++; k=way[i].len?(s-way[i].s0)/way[i].len:0; measure(); m.resize(size); s=way[i].s0+k*way[i].len; Site.kick(); },
        kill:function(){ dead=true; timers.forEach(clearTimeout); box.removeEventListener('click',tap); m.kill(); }
      };
    }
  };
})();

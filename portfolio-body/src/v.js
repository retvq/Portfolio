// Body v, "Down with you".
// A rope hangs in the right margin, from the header's torn paper to the foot of the page. The little man is on it, always at about the
// same height of the screen: he comes down as you scroll down and climbs when you scroll up.
//
// ONE simulation moves everything (step). Its input is the speed at which he has to travel along the rope, which is your scrolling:
//   y, yv     how far he is from where he should be, up or down: he lags when you fling, he bounces when you stop
//   x, xv     the rope in his hands, to the side. b1 and b2 follow it: the loose rope below him
//   a, av     his body around his hands, 0 hangs down. The faster he slides, the further the wind lifts him
//   l1, l2    his two legs, each a little later than the body
// It runs in fixed steps of 1/120 second and sleeps as soon as all of it is still.
//
// Coordinates: everything is in px from the top of the body ("page"). .v-st is a screen that sticks, `lo` is where its top is in the body.
(function(){
  // the words. w: a project, its name opens the story. {in the hand}. win: it has a window in a painted sky. _ keeps two words together
  var PAGE=[
    {id:'work',cls:'v-top',big:'I’ll come down {with_you.}',t:'Seven of my projects are on the way.'},
    {w:'crm',t:'Could Frappe do what Salesforce did? The client compared them, and chose Frappe.',win:'crm-calm'},
    {w:'meetingiq',t:'About two minutes after the call, you have your minutes.'},
    {w:'utilpulse',t:'It can tell a person from a script that fakes the clicks.',win:'utilpulse-calm'},
    {id:'approach',cls:'v-say',big:'I test the rope before I_promise anything.'},
    {w:'sih',t:'I came in as a_substitute, and we won. My second national win, after Smart_Agro_Hackathon.'},
    {w:'utildraw',t:'Describe a flowchart, get three, keep the one you like.',win:'utildraw-calm'},
    {w:'devhack',t:'We had never seen a sponsor deck. Over 60 partners signed.'},
    {w:'rag',t:'Ask a PDF something. It shows you where the answer was.'},
    {big:'These days I’m at L&amp;T_Finance.',t:'On-site, for Utilitarian_Labs.'},
    {big:'I also hold microphones.',t:'Twice at Microsoft Season of_AI, and as host of three IEEE_conferences.'},
    {cls:'v-end',end:1,big:'That’s all the rope I_have.',t:'The rest is easier to talk about.'}
  ];
  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function words(t){ return t.replace(/_/g,'&nbsp;').replace(/\{([^}]+)\}/,'<em class="sc">$1</em>'); }
  // the arrow stays with the last word of the name
  function name(p){
    var n=project(p.w).n, i=n.lastIndexOf(' ')+1;
    return '<h3><button class="v-n" data-story="'+p.w+'">'+n.slice(0,i)+'<span class="v-nb">'+n.slice(i)+Site.ico.arr+'</span></button></h3>';
  }
  function section(p){
    return '<section class="v-s'+(p.win?' v-pic':'')+(p.cls?' '+p.cls:'')+'"'+(p.id?' id="'+p.id+'" data-off="0"':'')+'>'+
      '<div class="rv">'+(p.w?name(p):'<h2>'+words(p.big)+'</h2>')+(p.t?'<p>'+words(p.t)+'</p>':'')+'</div>'+
      (p.win?'<div class="v-w">'+Site.sky(project(p.w).sky,0)+'<div class="v-m" data-cover="'+p.win+'"></div></div>':'')+
      (p.end?'<div class="v-ground"></div><div class="v-foot"></div>':'')+'</section>';
  }

  function clamp(v,a,b){ return v<a?a:v>b?b:v; }
  function soft(a,b,v){ v=clamp((v-a)/(b-a),0,1); return v*v*(3-2*v); }

  BODIES.v={
    n:'Down with you',
    d:'He comes down a rope beside you, and stops where you stop.',

    html:function(){
      return '<div class="v-p">'+PAGE.map(section).join('')+
        '<div class="v-in" aria-hidden="true"></div>'+
        '<div class="v-air v-back" aria-hidden="true"><div class="v-st"><svg class="v-rope"><defs>'+['var(--ink)','#A9BDD8'].map(function(c,i){ return '<linearGradient id="v-g'+i+'" class="v-g" gradientUnits="userSpaceOnUse" x1="0" x2="0"><stop offset="0" stop-opacity="0" style="stop-color:'+c+'"/><stop offset="1" style="stop-color:'+c+'"/></linearGradient>'; }).join('')+'</defs><path class="v-r1" style="stroke:url(#v-g0)"/><path class="v-r2" style="stroke:url(#v-g1)"/><g class="v-ks"></g></svg></div></div>'+
        '<div class="v-air v-front" aria-hidden="true"><div class="v-st"><i class="v-x"></i><button class="v-grab" tabindex="-1"></button></div></div></div>';
    },

    init:function(R){
      function q(s){ return R.querySelector(s); }
      function all(s){ return [].slice.call(R.querySelectorAll(s)); }
      var quiet=Covers.quiet, page=q('.v-p'), st=q('.v-front .v-st'), inn=q('.v-in'), ks=q('.v-ks'), r1=q('.v-r1'), r2=q('.v-r2'), fade=all('.v-g'), grab=q('.v-grab');

      // ---------- the measures of the page
      var W,H,SZ,U,RX,LEN,TOP,END,GY,HOME,HIP,UP=0,whole=false,placed=false,seats=[],knots=[],shoves=[],names=[];
      function at(e){ var x=0,y=0; for(;e&&e!==page;e=e.offsetParent){ x+=e.offsetLeft; y+=e.offsetTop; } return [x,y]; }
      function size(){
        var above=page.getBoundingClientRect().top+scrollY; whole=above>innerHeight*1.5; placed=false;      // whole: the header is there
        W=page.offsetWidth; H=innerHeight; LEN=page.offsetHeight; RX=q('.v-x').offsetLeft; SZ=W<761?74:98; U=SZ/100; HIP=47*U;
        HOME=W<761?H*.4:H*.38;
        begin(whole?H*(W<760?.4:.6):0); all('.v-st').forEach(function(e){ e.style.height=H+'px'; });
        GY=at(q('.v-ground'))[1]; END=GY-SZ*1.62;
        seats=all('.v-m').map(function(m,i){ var p=at(m); return {i:i,x:p[0]+m.offsetWidth-SZ*.36,y:p[1]}; });
        var S_=all('.v-s'); knots=[2,6,9].map(function(i){ return at(S_[i])[1]-H*.12; }).concat(END+9);
        shoves=all('.v-nb').map(function(e){ var p=at(e); return {e:e.lastChild,x:p[0]+e.offsetWidth,y:p[1]+e.offsetHeight*.55}; }).filter(function(w){ return w.x>RX-SZ*.75; });
        names=all('h2,h3').map(function(e){ var p=at(e); return {x:p[0]+Math.min(e.offsetWidth,SZ*3),y:p[1]+e.offsetHeight*.5,test:!!e.closest('#approach')}; });
        ks.innerHTML=knots.map(function(){ return '<g><path class="v-k" d="M-3.6 1.8C-5.4 -2.6 .8 -4.6 3.4 -2C5.6 .6 1.6 4.4 -1.4 3.4C-3.2 2.8 -3.8 1.2 -2.4 -.6"/></g>'; }).join('');
        if(man) man.resize(SZ);
      }

      // under the header the rope fades in below its button. The button only stands where it stays when the body is near
      function begin(up){ UP=Math.round(up); TOP=whole?Math.max(-H*.34,Math.min(-UP+150,0)):H*.1; page.style.setProperty('--up',UP+'px'); }
      function below(){ var b=document.getElementById('seework'); placed=true; if(b) begin(clamp(-(b.getBoundingClientRect().bottom+scr)-30,0,H)); }

      // ---------- the rope as a curve: sideways as a function of how far down. The same curve is drawn, held and knotted
      var N=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];                                   // [down, sideways, slope]
      function curve(y){
        var i=y<N[1][0]?0:y<N[2][0]?1:2, a=N[i], b=N[i+1], h=b[0]-a[0]||1, t=clamp((y-a[0])/h,0,1), s=1-t;
        return a[1]*s*s*(1+2*t)+a[2]*h*t*s*s+b[1]*t*t*(3-2*t)-b[2]*h*t*t*s;
      }
      function f(n){ return Math.round(n*100)/100; }

      // ---------- the simulation
      var S={y:0,yv:0,x:0,xv:0,b1:0,b1v:0,b2:0,b2v:0,a:0,av:0,l1:0,l1v:0,l2:0,l2v:0,k:0,kv:0}, v=0, clock=0, aim=0, aimTo=0, up=0;
      function pull(k,to,w,z,h){ var u=k+'v'; S[u]+=(w*w*(to-S[k])-2*z*w*S[u])*h; S[k]+=S[u]*h; }
      function step(h){
        clock+=h;
        var fall=v+S.yv, xa=S.xv, held=mode==='rope';
        up=soft(500,3000,fall);
        // up and down: a spring that never pulls harder than an arm, so from far away he comes at a steady speed
        if(held){ S.yv+=(-70*clamp(S.y-aim,-60,60)-5.4*S.yv)*h; S.y+=S.yv*h; }
        S.xv-=(S.x>3&&W<761?(S.x-3)*170+S.xv*7:0)*h; pull('x',0,2.7,.13,h); xa=(S.xv-xa)/h;
        pull('b1',S.x,4.6,.2,h); pull('b2',S.b1,3.7,.17,h);
        // his body: a pendulum under his hands. The wind lifts it to the left, over the page. On the right a phone has its edge
        var to=up*1.6-soft(400,2600,-fall)*.12, edge=W<761&&S.a<-.1, g=edge?170:32-15*up;
        S.av+=(-g*(S.a-to)+xa/SZ*1.2-(edge?9:1.6+2.3*up)*S.av+up*Math.sin(clock*23)*6)*h; S.a+=S.av*h;
        pull('l1',S.av*-.10+up*.25,9,.22,h); pull('l2',S.av*-.11-up*.2,7.4,.3,h);
        pull('k',Math.max(soft(260,900,Math.abs(fall)),soft(.12,.6,Math.abs(S.a))),9,.8,h);
      }
      function still(){
        return Math.abs(v)<2&&Math.abs(S.y-aim)<.4&&Math.abs(S.yv)<3&&Math.abs(S.x)<.25&&Math.abs(S.xv)<.8&&Math.abs(S.a)<.008&&Math.abs(S.av)<.025&&
          Math.abs(S.b1-S.x)<.3&&Math.abs(S.b2-S.b1)<.4&&Math.abs(S.b2v)<1;
      }
      // something pushes: up or down, sideways, and round his hands
      function kick(y,x,a){ S.yv+=y; S.xv+=x; S.av+=a||0; Site.kick(); }

      // ---------- where he is: on the rope, off to a window, sitting there, back on the rope, falling, on the ground
      var man=window.Man&&Man.mount?Man.mount(st,{x:0,y:0,size:page.offsetWidth<761?74:98,dir:1,pose:'hang'}):null;
      var mode='rope', lo=0, scr=0, tb=null, u=0, last=0, phase=0, ease1=0, rest=0, restTo=0, cosy=0, cosyTo=0, sip=0, sipTo=0, seat=null, left=null, t1=0, yl=0;

      function measure(){ scr=-page.getBoundingClientRect().top; if(whole&&!placed&&scr>-H*1.1) below(); lo=clamp(scr,-UP,LEN-H); }      // the only look at the layout in a frame
      function goal(){ return clamp(scr+HOME,TOP,END); }                                          // where his hands should be, in the page

      function frame(n){
        var dt=last&&n-last<120?Math.max(.001,(n-last)/1000):1/60; last=n; measure();
        var g=goal(), v0=v, raw, d, i, k;
        if(quiet){ tb=g; u=g; calm(); return false; }
        if(tb===null) tb=g;
        raw=(g-tb)/dt; if(Math.abs(g-tb)>H*1.7) raw=0;                           // the page jumped there, and so does he
        tb=g; v+=(raw-v)*(1-Math.exp(-dt/.05)); if(Math.abs(v)<1) v=0;
        d=v-v0;                                                                  // the page pulls away under him, or stops
        S.yv-=230*Math.tanh(d*.19/230); S.xv-=34*Math.tanh(d*.028/34);
        for(k=clamp(Math.round(dt*120),1,8),i=0;i<k;i++) step(1/120);
        if(mode==='rope'){                                                       // never past either end of the rope
          if(tb+S.y>END+2){ S.y=END+2-tb; S.yv=Math.min(S.yv,0); } else if(whole&&tb+S.y<-UP+90){ S.y=-UP+90-tb; S.yv=Math.max(S.yv,0); }
          bumps(); u=tb+S.y;
        }
        act(n,dt); draw();
        return !still()||mode==='on'||mode==='over'||mode==='fall'||Math.abs(u-tb)>1&&mode==='seat'||Math.abs(rest-restTo)>.004||Math.abs(cosy-cosyTo)>.004||Math.abs(sip-sipTo)>.004||aim!==aimTo;
      }

      // a knot in the rope, and an arrow that is near enough for his foot: he kicks himself off
      var was=null;
      function bumps(){
        var w=tb+S.y;
        if(was!==null&&Math.abs(w-was)<H*.5){
          knots.forEach(function(y,i){ if(i<3&&(was-y)*(w-y)<0) kick(w>was?-120:90,i%2?14:-16,.7); });
          shoves.forEach(function(o){
            var p=was+HIP*1.5-o.y, r=w+HIP*1.5-o.y; if(p*r>=0||Math.abs(v)>1300||Math.abs(v)<12) return;
            S.l1v+=15; kick(0,20,-.9); later(function(){ o.e.style.transform='translate3d(-9px,0,0)'; },70); later(function(){ o.e.style.transform=''; },260);
          });
        }
        was=w;
      }

      // ---------- what he decides
      var idle=0, moved=0;
      function act(n,dt){
        var speed=Math.abs(v);
        if(speed>14||mode!=='rope'){ if(idle){ clearTimeout(t1); idle=0; } if(speed>14) moved=n; }
        rest+=(restTo-rest)*(1-Math.exp(-dt*7)); cosy+=(cosyTo-cosy)*(1-Math.exp(-dt*5)); sip+=(sipTo-sip)*(1-Math.exp(-dt*6));
        if(mode==='rope'){
          if(speed>14){ aim=aimTo=0; if(restTo) wake(); man.look(RX-10,u-lo+(v>0?SZ*2.2:-SZ*2.2)); }
          else if(aim!==aimTo) aim+=clamp(aimTo-aim,-130*dt,130*dt);              // on his way to a window, hand over hand
          else if(!idle&&n-moved>420&&tb<END-1){ idle=1; t1=later(settle,60); }
          // the upper edge of a window comes by at the height of his seat
          if(speed<460) seats.forEach(function(s){ if(mode==='rope'&&s.i!==left&&Math.abs(s.y-u-HIP)<18) off(s); });
          if(left!==null&&Math.abs(seats[left].y-u-HIP)>SZ*1.3) left=null;
          if(u>=END-4&&speed<14&&Math.abs(S.yv)<60&&GY-scr<H*.96&&n-moved>450) drop();
        }
        else if(mode==='over') over(n,dt);
        else if(mode==='seat'){ u=tb+(u-tb)*Math.exp(-dt*2.4); var y=seat.y-scr; if(y<H*.2||y>H*.8||speed>1000) on(); }
        else if(mode==='on'){ u=yl+lo; if(n-ease1>300){ mode='rope'; S.y=u-tb; S.yv=0; was=null; kick(0,-26,.6); } }
        else if(mode==='ground'){ if(GY-scr>H*.97) on(); }
        else if(mode==='fall') falling(n);
      }

      // the page stands still: he turns to it, hangs on one arm and looks at what you are looking at. Later he makes himself comfortable
      function settle(){
        if(mode!=='rope') return;
        var mid=scr+H*.42, best=names.reduce(function(a,b){ return Math.abs(b.y-mid)<Math.abs(a.y-mid)?b:a; });
        var near=seats.filter(function(s){ var y=s.y-scr; return s.i!==left&&y>H*.24&&y<H*.74&&Math.abs(s.y-u-HIP)<H*.34; })[0];
        man.look(best.x,best.y-lo);
        if(GY-scr<H*.93&&END-tb<H*.5){ aimTo=END-tb; Site.kick(); return; }
        if(near&&tb<END-1){ aimTo=near.y-HIP-tb; Site.kick(); return; }
        if(best.test&&!tested){ tested=true; tug(); return; }
        restTo=1; man.face(-1); Site.kick();
        t1=later(tea,4600);
      }
      var tested=false;
      function tug(){ kick(330,0,.3); later(function(){ if(mode==='rope') kick(360,0,-.3); },620); t1=later(settle,1700); }
      function wake(){ restTo=cosyTo=sipTo=0; clearTimeout(t1); man.prop(null); if(mode==='rope') man.face(1); }
      function resting(){ return mode==='rope'&&restTo; }
      function tea(){ if(!resting()) return; cosyTo=1; man.prop('tea'); man.look(null); Site.kick(); t1=later(drink,2600); }
      function drink(){
        if(!resting()) return; sipTo=1; Site.kick();
        t1=later(function(){ if(!resting()) return; sipTo=0; kick(0,(Math.random()-.5)*8,.16); t1=later(drink,5200+Math.random()*4200); },1500);
      }

      // from the rope to the window: he gathers himself, swings across on the rope, puts a hand on the window's edge, sits down, and only then lets go
      var o=null;
      function off(s){
        var D=man.at.dir; wake(); mode='over'; seat=s; aim=aimTo=0; S.y=S.yv=0; rest=cosy=sip=0;
        o={n:last,own:own,x:RX+S.x+D*own.hip[0]*U,y:u+own.hip[1]*U,r:S.x}; inn.appendChild(man.el); man.look(null); man.face(-1);
      }
      function over(n,dt){
        var s=seat, t=(n-o.n)/1000, w=o.own, up_=soft(0,.3,t), q=soft(.24,.84,t), k1=soft(.08,.46,t), k2=soft(.6,1,t), dip=t>.8&&t<1.2?Math.sin((t-.8)*7.854):0, D=man.at.dir, X;
        if(Math.abs(v)>900){ man.reach(null); on(); return; }
        X=mix(mix(o.r,4,up_),s.x+SZ*.2-RX,q); S.xv=clamp((X-S.x)/dt,-160,160); S.x=X;
        var x=mix(o.x+4*up_,s.x,q), y=mix(o.y,s.y-4.8*U,q)-Math.sin(q*3.1416)*SZ*.12+dip*1.2, lean=mix(mix(w.lean,12,k1),4,k2)+dip*8, sx=28*Math.sin(lean*RAD), sy=-28*Math.cos(lean*RAD);
        function to(a,b,c){ return [mix(mix(a[0],b[0],k1),c[0],k2),mix(mix(a[1],b[1],k1),c[1],k2)]; }
        var h=soft(.3,.66,t), near=[mix(RX+S.x,s.x+SZ*.19,h),mix(u+5,s.y-1,h)-Math.sin(h*3.1416)*5], far=[RX+S.x,u];
        function arm(p){ return bones(sx,sy,D*(p[0]-x)/U,(p[1]-y)/U); }
        man.place(x,y+4.8*U); man.pose({hip:[0,-4.8],lean:lean,head:mix(mix(w.head,12,k1),2,k2),arm:arm(near),arm2:arm(far),leg:to(w.leg,[96,108],[80,76]),leg2:to(w.leg2,[78,96],[72,66])},0); man.reach({near:near,far:far});
        if(t<1.3) return;
        mode='seat'; man.reach(null); man.place(s.x,s.y); man.pose('sit',460); S.xv=70;                          // the rope swings back without him
        later(function(){ if(mode==='seat'&&seat===s) man.look(s.x-SZ*2.6,s.y-SZ*1.1); },700);
      }
      function on(){                                                             // back: into the screen that sticks, and to the rope
        var a=man.at, y=clamp(a.y-lo-(mode==='ground'?SZ*1.05:HIP),SZ*.4,Math.min(H-SZ*.6,END-lo));
        man.place(a.x,a.y-lo); st.appendChild(man.el); left=mode==='seat'?seat.i:null; mode='on'; ease1=last; yl=y; aim=aimTo=0;
        man.look(null); man.face(1); man.pose({hip:[-6,46],lean:4,head:-10,arm:[166,12],arm2:[150,24],leg:[30,52],leg2:[4,40]},290); man.place(RX,y,290); Site.kick();
      }
      // the end of the rope: a look down, and he lets go
      var fell=0, fy=0;
      function drop(){ wake(); mode='wait'; man.face(-1); man.look(RX-SZ*.1,GY-lo); later(function(){
          if(mode!=='wait') return; if(goal()+aim<END-5||GY-scr>H*.97){ mode='rope'; S.y=u-tb; was=null; Site.kick(); return; }
          mode='fall'; fell=last; fy=u+SZ*.98; inn.appendChild(man.el); man.reach(null); man.look(null); own.hip=[own.hip[0],own.hip[1]-98]; man.pose(own,0); man.place(RX-SZ*.05,fy); man.pose({lean:4,head:14,arm:[168,8],arm2:[150,16],leg:[16,26,-24],leg2:[-6,32,-24]},180); kick(0,16,0);
        },640); }
      function falling(n){
        if(!falling.t) falling.t=n; var t=(n-falling.t)/1000, y=fy+1100*t*t;
        if(y<GY){ man.place(RX-SZ*.05,y); return; }
        falling.t=0; mode='ground'; man.place(RX-SZ*.05,GY);
        man.play('land',{into:60}).then(function(ok){ return ok&&man.play('dust'); }).then(function(ok){ if(!ok||mode!=='ground') return; man.face(-1); man.look(RX-SZ*2,GY-SZ*.9); });
      }
      function calm(){                                                           // without motion he just hangs there, or stands where it ends
        var end=tb>=END-1; if(end===(mode==='ground')&&calm.on){ if(!end) man.place(RX,tb-lo); draw(); return; }
        calm.on=1; mode=end?'ground':'rope'; (end?inn:st).appendChild(man.el); man.face(-1); man.pose(end?'stand':'hang1',0); man.place(RX,end?GY:tb-lo); draw();
      }

      // ---------- drawing
      function draw(){
        var held=mode==='rope'||mode==='wait', grip=held||mode==='over', a=Math.max(-UP-lo,-H*.6), hy=(grip||mode==='seat'?u:tb)-lo, e=Math.min(END+9-lo,H+150), far=Math.max(e-hy,20), i, s, p, w, h;
        N[0]=[a,0,0]; N[1]=[hy,S.x,0]; N[2]=[hy+far*.46,S.x+(S.b1-S.x)*Math.min(1,far/200),0]; N[3]=[hy+far,S.x+(S.b2-S.x)*Math.min(1,far/200),0];
        N[0][2]=S.x/(hy-a)*(grip?1:.5)-S.xv*.0002; N[1][2]=(S.x/(hy-a)+(N[2][1]-S.x)/(far*.46))*.5; N[2][2]=(N[3][1]-S.x)/far; N[3][2]=(N[3][1]-N[2][1])/(far*.54);
        for(s='M'+f(RX)+' '+f(a),i=0;i<3;i++){
          p=N[i]; w=N[i+1]; h=(w[0]-p[0])/3;
          s+='C'+f(RX+p[1]+p[2]*h)+' '+f(p[0]+h)+' '+f(RX+w[1]-w[2]*h)+' '+f(w[0]-h)+' '+f(RX+w[1])+' '+f(w[0]);
        }
        r1.setAttribute('d',s); r2.setAttribute('d',s); fade.forEach(function(g){ g.setAttribute('y1',f(-UP-lo)); g.setAttribute('y2',f(-UP-lo+150)); }); r2.style.strokeDashoffset=f(((a+lo)%6+6)%6);
        [].forEach.call(ks.children,function(g,i){ var y=knots[i]-lo; g.setAttribute('transform','translate('+f(RX+curve(y))+' '+f(clamp(y,-60,H+60))+')'); });
        if(held&&man&&!quiet) body(hy);
      }
      function mix(a,b,k){ return a+(b-a)*k; }
      var own=null;                                                               // the pose he has on the rope
      var RAD=Math.PI/180;
      // the same two bones the figure has: only so that his arms keep their angles when he lets go
      function bones(sx,sy,x,y){
        var dx=x-sx, dy=y-sy, d=clamp(Math.hypot(dx,dy),3,26.9), b=Math.atan2(dx,dy)/RAD, a=Math.acos(clamp((27+d*d)/(28*d),-1,1))/RAD;
        return [b-a,180-Math.acos(clamp((365-d*d)/364,-1,1))/RAD];
      }
      // One pose out of the simulation: hand over hand, sliding with his legs in the wind, or hanging on one arm. x forward, y down, 100 units high
      function body(hy){
        var D=man.at.dir, k=S.k, r=rest*(1-k), z=cosy*r, A=S.a/RAD, ca=Math.cos(S.a), sa=Math.sin(S.a)*D, rel=(v+S.yv)/U, dt=1/60;
        phase+=clamp(rel/26,-2.2,2.2)*dt*(1-k)*(1-r);
        var c=Math.sin(phase*6.2832), b=Math.cos(phase*12.566)*1.3*(1-k)*(1-r)*Math.min(1,Math.abs(rel)/20);
        var hx=mix(mix(-13,-3,k),-1,r), hh=mix(mix(44,51,k),51.4,r)+b, lean0=mix(mix(5,1,k),mix(19,16,z),r);
        var hip=[hx*ca-hh*sa,hx*sa+hh*ca], lean=lean0+D*A, sx=hip[0]+28*Math.sin(lean*RAD), sy=hip[1]-28*Math.cos(lean*RAD);
        // his hands on the rope: one holds and goes up with it while the other reaches past
        function grip(p){ p=(p%1+1)%1; var q=(p-.6)/.4; return p<.6?[0,8-14*p/.6]:[-3*Math.sin(q*3.1416),-6+14*q*q*(3-2*q)]; }
        var g1=grip(phase), g2=grip(phase+.5), wide=mix(1,.42,k);
        var n=[g1[0]*(1-k),g1[1]*wide-3*k], m=[g2[0]*(1-k)*(1-r),mix(g2[1]*wide+3*k,0,r)];
        // resting: the far arm holds, the near one hangs beside him. Later there is a cup of tea in it
        var a1=mix(12,mix(20,40,sip),z), e1=mix(20,mix(78,114,sip),z), fx=sx+14*Math.sin(a1*RAD)+13*Math.sin((a1+e1)*RAD), fy_=sy+14*Math.cos(a1*RAD)+13*Math.cos((a1+e1)*RAD);
        n[0]=mix(n[0],fx,r); n[1]=mix(n[1],fy_,r);
        function on(p,free){ var y=hy+p[1]*U; return [RX+D*p[0]*U+mix(curve(y),S.x,free),y]; }
        var w=Math.sin(clock*17)*up, legs=[mix(mix(60+9*c,2,k),mix(6,16,z),r),mix(mix(92+8*c,24+w*16,k),mix(18,44,z),r),mix(mix(44-9*c,-6,k),mix(-10,-3,z),r),mix(mix(72-8*c,38-w*18,k),mix(34,6,z),r)];
        man.place(RX+S.x,hy);
        man.pose(own={hip:hip,lean:lean,head:mix(mix(-14,-26,k)-D*A*.25,mix(9,mix(6,-4,sip),z),r),arm:bones(sx,sy,n[0],n[1]),arm2:bones(sx,sy,m[0],m[1]),
          leg:[legs[0]-D*(A+S.l1/RAD),legs[1]],leg2:[legs[2]-D*(A+S.l2/RAD),legs[3]],sm:mix(.5,-.7,up)},0);
        man.reach({near:on(n,r),far:on(m,0)});
      }

      // ---------- a touch on him: he swings
      function poke(e){ if(mode==='rope') kick(-40,e.clientX>RX+S.x?-52:-30,e.clientX>RX+S.x?1.9:1.3); }
      if(!quiet) grab.addEventListener('click',poke);

      // ---------- timers
      var timers=[]; function later(g,ms){ var t=setTimeout(g,ms); timers.push(t); return t; }

      size(); measure(); tb=u=goal(); if(!man) mode='none'; if(quiet&&man) calm(); else { S.y=-H*.26; u=tb+S.y; draw(); Site.kick(); }      // he comes down into the picture
      return {frame:frame,size:function(){ if(page.offsetWidth===W&&page.offsetHeight===LEN) return;      // only a phone's address bar
          size(); tb=null; was=null; if(mode==='seat'){ seat=seats[seat.i]; man.place(seat.x,seat.y); } if(mode==='ground') man.place(RX-SZ*.05,GY); },
        kill:function(){ timers.forEach(clearTimeout); if(man) man.kill(); }};
    }
  };
})();

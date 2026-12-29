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
    {id:'work',cls:'v-top',big:'I’ll come down {with_you.}',t:'Seven things I built are on the way.'},
    {w:'crm',t:'Could Frappe do what Salesforce did? The client compared them, and chose Frappe.',win:'crm-calm'},
    {w:'meetingiq',t:'About two minutes after the call, you have your minutes.'},
    {w:'utilpulse',t:'It can tell a person from a script that fakes the clicks.',win:'utilpulse-calm'},
    {id:'approach',cls:'v-say',big:'I test the rope before I_promise anything.'},
    {w:'sih',t:'I came in as a_substitute. We won the national finale.'},
    {w:'utildraw',t:'Describe a flowchart, get three, keep the one you like.',win:'utildraw-calm'},
    {w:'devhack',t:'We had never seen a sponsor deck. Over 60 partners signed.'},
    {w:'rag',t:'Ask a PDF something. It shows you where the answer was.'},
    {cls:'v-say',big:'These days I’m at L&amp;T Finance.',t:'On-site, for Utilitarian Labs.'},
    {cls:'v-end',end:1,big:'That’s all the rope I_have.',t:'The rest is easier to talk about.'}
  ];
  function project(id){ return WORK.filter(function(w){ return w.id===id; })[0]; }
  function words(t){ return t.replace(/_/g,'&nbsp;').replace(/\{([^}]+)\}/,'<em class="sc">$1</em>'); }
  // the arrow stays with the last word of the name
  function name(p){
    var n=project(p.w).n, i=n.lastIndexOf(' ')+1;
    return '<h3><button class="v-n" data-story="'+p.w+'">'+n.slice(0,i)+'<span class="v-nb"><span class="v-push">'+n.slice(i)+'</span>'+Site.ico.arr+'</span></button></h3>';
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
        '<div class="v-air" aria-hidden="true"><div class="v-st"><i class="v-x"></i><svg class="v-rope"><path class="v-r1"/><path class="v-r2"/><g class="v-ks"></g></svg></div></div></div>';
    },

    init:function(R){
      function q(s){ return R.querySelector(s); }
      function all(s){ return [].slice.call(R.querySelectorAll(s)); }
      var quiet=Covers.quiet, page=q('.v-p'), st=q('.v-st'), inn=q('.v-in'), svg=q('.v-rope'), r1=q('.v-r1'), r2=q('.v-r2');
      var him=document.createElement('div'); him.className='v-him'; st.appendChild(him);

      // ---------- the measures of the page
      var W,H,SZ,RX,LEN,TOP,END,GY,HOME,HIP,seats,knots,words_;
      function at(e){ var x=0,y=0; for(;e&&e!==page;e=e.offsetParent){ x+=e.offsetLeft; y+=e.offsetTop; } return [x,y]; }
      function size(){
        var above=page.getBoundingClientRect().top+scrollY;
        W=page.offsetWidth; H=innerHeight; LEN=page.offsetHeight; RX=q('.v-x').offsetLeft; SZ=W<761?66:92;
        HOME=H*.4; HIP=SZ*.66;
        page.style.setProperty('--up',above>H*1.5?'1.13':'0');                 // under the header the rope begins at its torn paper
        UP=above>H*1.5?H*1.13:H*.06; TOP=above>H*1.5?-H*.36:H*.1;
        GY=at(q('.v-ground'))[1]; END=GY-SZ*1.9;
        seats=all('.v-m').map(function(m){ var p=at(m); return {x:Math.min(p[0]+m.offsetWidth-SZ*.3,RX-SZ*.42),y:p[1],e:m}; });
        knots=all('.v-s').filter(function(s,i){ return i===2||i===6||i===8; }).map(function(s){ return {y:at(s)[1]+s.offsetHeight-H*.2}; });
        words_=all('.v-push').map(function(e){ var p=at(e); return {e:e,x:p[0]+e.offsetWidth,y:p[1]+e.offsetHeight*.5}; }).filter(function(w){ return w.x>RX-SZ*1.5; });
      }
      var UP=0;

      // ---------- the rope as a curve: sideways as a function of how far down. The same curve is drawn, held and knotted
      var N=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]];                                   // [down, sideways, slope]
      function curve(y){
        var i=y<N[1][0]?0:y<N[2][0]?1:2, a=N[i], b=N[i+1], h=b[0]-a[0]||1, t=clamp((y-a[0])/h,0,1), s=1-t;
        return a[1]*s*s*(1+2*t)+a[2]*h*t*s*s+b[1]*t*t*(3-2*t)-b[2]*h*t*t*s;
      }
      function f(n){ return Math.round(n*100)/100; }

      // ---------- the simulation
      var S={y:0,yv:0,x:0,xv:0,b1:0,b1v:0,b2:0,b2v:0,a:0,av:0,l1:0,l1v:0,l2:0,l2v:0}, v=0, clock=0;
      function pull(k,to,w,z,h){ var u=k+'v'; S[u]+=(w*w*(to-S[k])-2*z*w*S[u])*h; S[k]+=S[u]*h; }
      function step(h){
        clock+=h;
        var fall=v+S.yv, up=soft(420,3000,fall), xa=S.xv, free=mode==='rope'?1:0;
        // up and down: a spring that never pulls harder than an arm, so from far away he comes at a steady speed
        S.yv+=(-70*clamp(S.y,-70,70)-5.2*S.yv)*h; S.y+=S.yv*h;
        pull('x',0,2.7,.13,h); xa=(S.xv-xa)/h;
        pull('b1',S.x,4.6,.2,h); pull('b2',S.b1,3.7,.17,h);
        // his body: a pendulum under his hands. The wind lifts it to the left, over the page. To the right there is the edge of the screen
        var to=up*1.62-soft(300,2600,-fall)*.1, g=S.a<-.16&&W<761?95:30-14*up;
        S.av+=(-g*(S.a-to)+xa/SZ*1.15-(1.5+2.2*up)*S.av+up*Math.sin(clock*23)*5)*h; S.a+=S.av*h;
        pull('l1',S.a*.35+up*.55+S.av*-.05,8,.24,h); pull('l2',S.a*.2-up*.35+S.av*-.09,6.3,.2,h);
      }
      function still(){
        return Math.abs(v)<2&&Math.abs(S.y)<.3&&Math.abs(S.yv)<3&&Math.abs(S.x)<.25&&Math.abs(S.xv)<.8&&Math.abs(S.a)<.006&&Math.abs(S.av)<.02&&
          Math.abs(S.b1-S.x)<.3&&Math.abs(S.b2-S.b1)<.4&&Math.abs(S.b2v)<1;
      }
      // something pushes: up or down, sideways, and round his hands
      function kick(y,x,a){ S.yv+=y; S.xv+=x; S.av+=a||0; Site.kick(); }

      // ---------- where he is
      var man=window.Man&&Man.mount?Man.mount(him,{x:0,y:0,size:SZ0(),dir:-1,pose:'hang'}):null;
      function SZ0(){ return page.offsetWidth<761?66:92; }
      var mode='rope', lo=0, scr=0, tb=null, u=0, last=0, phase=0;

      function measure(){                                                         // the only look at the layout in a frame
        var top=page.getBoundingClientRect().top; scr=-top;
        lo=clamp(scr,-UP,LEN-H);
      }
      function goal(){ return clamp(scr+HOME,TOP,END); }                         // where his hands should be, in the page

      function frame(n){
        var dt=last&&n-last<120?(n-last)/1000:1/60; last=n; measure();
        var g=goal(), raw, v0=v, i, k;
        if(tb===null||quiet) tb=g;
        raw=(g-tb)/dt; if(Math.abs(g-tb)>H*1.6){ raw=0; v=0; }                   // the page jumped there: so does he
        tb=g; v+=(raw-v)*(1-Math.exp(-dt/.05));
        if(quiet){ S.y=S.x=S.a=0; v=0; }
        else {
          var d=v-v0;                                                            // the page pulls away under him, or stops
          S.yv-=210*Math.tanh(d*.17/210)*1.0; S.xv-=Math.tanh(d*.03/60)*60;
          for(k=Math.min(8,Math.round(dt*120))||1,i=0;i<k;i++) step(1/120);
          bumps();
        }
        u=tb+S.y;
        act(n,dt);
        draw(dt);
        return !quiet&&(!still()||busy());
      }
      var was=null;
      function bumps(){
        if(was!==null&&mode==='rope'){
          knots.forEach(function(o){ if((was-o.y)*(u-o.y)<0) kick(u>was?-95:80,(o.y%2?1:-1)*16,.5); });
          words_.forEach(function(o){ var p=was+HIP*1.35, w=u+HIP*1.35; if((p-o.y)*(w-o.y)<0&&Math.abs(v)<1500){ kick(0,26,-1.2); nudge(o.e); } });
        }
        was=u;
      }
      function nudge(e){ e.style.transform='translate3d(-7px,0,0)'; later(function(){ e.style.transform=''; },170); }
      function act(){}
      function busy(){ return false; }

      // ---------- drawing
      function draw(){
        var on=mode==='rope', a=Math.max(-UP-lo,-H*.6), hy=(on?u:tb)-lo, e=Math.min(END+16-lo,H+50), far=Math.max(e-hy,40), i, s;
        N[0]=[a,0,0]; N[1]=[hy,S.x,0]; N[2]=[hy+far*.46,S.b1,0]; N[3]=[hy+far,S.b2,0];
        N[0][2]=S.x/(hy-a)*(on?1:.5)-S.xv*.0002; N[1][2]=(S.x/(hy-a)+(S.b1-S.x)/(far*.46))*.5; N[2][2]=(S.b2-S.x)/far; N[3][2]=(S.b2-S.b1)/(far*.54);
        for(s='M'+f(RX)+' '+f(a),i=0;i<3;i++){
          var p=N[i], w=N[i+1], h=(w[0]-p[0])/3;
          s+='C'+f(RX+p[1]+p[2]*h)+' '+f(p[0]+h)+' '+f(RX+w[1]-w[2]*h)+' '+f(w[0]-h)+' '+f(RX+w[1])+' '+f(w[0]);
        }
        r1.setAttribute('d',s); r2.setAttribute('d',s); r2.style.strokeDashoffset=f(((a+lo)%6+6)%6);
        if(on) hold(hy);
      }
      function hold(hy){
        him.style.transform='translate3d('+f(RX+S.x)+'px,'+f(hy)+'px,0) rotate('+f(S.a*57.3)+'deg)';
      }

      // ---------- timers
      var timers=[]; function later(g,ms){ var t=setTimeout(g,ms); timers.push(t); return t; }

      size(); measure(); tb=goal(); u=tb; draw();
      return {frame:frame,size:function(){ size(); tb=null; was=null; },kill:function(){ timers.forEach(clearTimeout); if(man) man.kill(); },S:S,kick:kick};
    }
  };
})();

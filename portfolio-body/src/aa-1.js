// Body aa, first part: who he is (the way out of the header) and what he works on now.
(function(){
// waits until his ground is well on the screen, so that nothing falls unseen
async function near(g,k){ while(!Guy.quiet&&k.el.getBoundingClientRect().top+g.y>innerHeight*.84){ if(!await g.wait(110)) return false; } return true; }
// the fall, with its dust on the line where the foot lands
function fall(k,s,foot,from,ms){ var e=k.one(s); if(!e.__down&&!Guy.quiet) setTimeout(function(){ AA.puff(k,k.one(foot)); },ms*.78); return AA.drop(k,s,{from:from,ms:ms,dust:false}); }
Hood.part('aa',10,{name:'who',
  html:function(){ return '<div class="aa-top"></div><div class="aa-foot"><h2 class="aa-h aa-name">Ritvik<br>Vasundh</h2></div><div class="aa-line"></div><div class="aa-col"><p class="aa-t">I\'m an AI developer in Bengaluru. I like starting where the problem is messy, with the people who have it.</p><p class="aa-t">Then I build the thing that fixes it, and stay for the complaints.</p></div>'; },
  floor:function(k){ return k.box('.aa-line').t; }, from:'there', dir:'you',
  x:function(k){ return innerWidth<1000?k.W()*.84:Math.max(k.box('.aa-name').r+130,k.W()*.53); },
  init:function(el,k){ AA.up(k,'.aa-name'); return {}; },
  play:async function(g,k){
    if(!await AA.come(g,k,'you',innerWidth<1000?1.6:2.1)) return;
    if(!await near(g,k)||!await g.wait(350)) return;
    var b=k.box('.aa-name'), f=k.box('.aa-line').t; g.look(b.l+b.w*.6,f-420); if(!await g.wait(500)) return;
    await fall(k,'.aa-name','.aa-foot',Math.max(innerHeight*.8,b.b+40),640); if(!k.here()||k.g!==g) return;
    g.look(b.l+b.w*.6,b.t+b.h*.5);
    if(!await g.walk(k.startX+16,{moon:1,speed:.9})) return;
    if(!await g.wait(600)) return;
    g.look('you'); g.play('fold');
  }});
Hood.part('aa',14,{name:'now',id:'work',
  html:function(){ return '<div class="aa-top"></div><div class="aa-five"><span class="aa-t">about</span><div class="aa-foot"><span class="aa-num">5</span></div></div><div class="aa-line"></div><div class="aa-col"><h2 class="aa-h">documents, one loan application.</h2><p class="aa-t">Do they agree with each other? I work <span class="aa-nb">on-site</span> at L&amp;T Finance for Utilitarian Labs, on a team of five. My part compares every field across the documents and says how sure it is.</p><p class="aa-t">It\'s early. The rest of my work is below, one thing at a time.</p></div>'; },
  floor:function(k){ return k.box('.aa-line').t; }, from:'there', dir:'you',
  x:function(k){ return innerWidth<1000?k.W()*.74:Math.max(k.box('.aa-num').r+150,k.W()*.53); },
  init:function(el,k){ AA.up(k,'.aa-num'); return {}; },
  play:async function(g,k){
    if(!await AA.come(g,k,'you',innerWidth<1000?1.6:2.1)) return;
    if(!await near(g,k)||!await g.wait(400)) return;
    var b=k.box('.aa-num'), f=k.box('.aa-line').t; g.look(b.l+b.w*.5,f-460); if(!await g.wait(550)) return;
    await fall(k,'.aa-num','.aa-foot',innerHeight*.9,660); if(!k.here()||k.g!==g) return;
    if(!await g.walk(k.startX+24,{moon:1,speed:1})) return;
    if(!await g.wait(350)) return;
    g.look(b.l+b.w*.5,b.t+b.h*.6); if(!await g.wait(700)) return;
    g.look('you'); g.play('fold');
  }});
})();

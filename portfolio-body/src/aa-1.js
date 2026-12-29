// Body aa, first part: who he is (the way out of the header) and what he works on now.
Hood.part('aa',10,{name:'who',
  html:function(){ return '<div class="aa-top"></div><h2 class="aa-h aa-name">Ritvik<br>Vasundh</h2><div class="aa-line"></div><div class="aa-col"><p class="aa-t">I\'m an AI developer in Bengaluru. I like starting where the problem is messy, with the people who have it.</p><p class="aa-t">Then I build the thing that fixes it, and stay for the complaints.</p></div>'; },
  floor:function(k){ return k.box('.aa-line').t; }, from:'there', dir:'you',
  x:function(k){ return innerWidth<1000?k.W()*.84:k.box('.aa-name').r+130; },
  init:function(el,k){ AA.up(k,'.aa-name'); return {}; },
  play:async function(g,k){
    if(!await AA.come(g,k,'you')) return;
    if(!await g.wait(350)) return;
    var b=k.box('.aa-name'), f=k.box('.aa-line').t; g.look(b.l+b.w*.6,f-420); if(!await g.wait(500)) return;
    await AA.drop(k,'.aa-name',{from:Math.max(innerHeight*.8,b.b+40),ms:640}); if(!k.here()||k.g!==g) return;
    g.look(b.l+b.w*.6,b.t+b.h*.5);
    if(!await g.walk(k.startX+16,{moon:1,speed:.9})) return;
    if(!await g.wait(600)) return;
    g.look('you'); g.play('fold');
  }});
Hood.part('aa',14,{name:'now',id:'work',
  html:function(){ return '<div class="aa-top"></div><div class="aa-five"><span class="aa-t">about</span><span class="aa-num">5</span></div><div class="aa-line"></div><div class="aa-col"><h2 class="aa-h">documents, one loan application.</h2><p class="aa-t">Do they agree with each other? I work on-site at L&amp;T Finance for Utilitarian Labs, on a team of five. My part compares every field across the documents and says how sure it is.</p><p class="aa-t">It\'s early. The rest of my work is below, one thing at a time.</p></div>'; },
  floor:function(k){ return k.box('.aa-line').t; }, from:'there', dir:'you',
  x:function(k){ return innerWidth<1000?k.W()*.74:k.box('.aa-num').r+150; },
  init:function(el,k){ AA.up(k,'.aa-num'); return {}; },
  play:async function(g,k){
    if(!await AA.come(g,k,'you')) return;
    if(!await g.wait(400)) return;
    var b=k.box('.aa-num'), f=k.box('.aa-line').t; g.look(b.l+b.w*.5,f-460); if(!await g.wait(550)) return;
    await AA.drop(k,'.aa-num',{from:innerHeight*.9,ms:660}); if(!k.here()||k.g!==g) return;
    if(!await g.walk(k.startX+24,{moon:1,speed:1})) return;
    if(!await g.wait(350)) return;
    g.look(b.l+b.w*.5,b.t+b.h*.6); if(!await g.wait(700)) return;
    g.look('you'); g.play('fold');
  }});

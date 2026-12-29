// Version ad, the opening: hello, who I am, work, and a breath before the projects.
AD.part(10,{name:'hello',html:function(){ return '<h2 class="ad-h">Go at your own pace.</h2><p class="ad-p">I\'ll walk along.</p>'; },
  rest:async function(g,k){
    if(!await g.face(k.n?25:'you',300)) return;
    if(!k.n){ if(!await g.wave(1300)) return; }
    g.play('idle');
  }});
AD.part(11,{name:'who',html:function(){ return '<p class="ad-big">I\'m Ritvik Vasundh, an AI developer in Bengaluru.</p><p class="ad-big">I build software that people use at work.</p>'; },
  rest:async function(g,k){
    if(!await g.face(30,250)) return;
    g.look('you'); g.play('talk',{fade:.25}); if(!await g.wait(2200)) return;
    g.play('idle',{fade:.4});
  }});
AD.part(12,{name:'work',id:'work',html:function(){ return '<p class="ad-p">Right now</p><h2 class="ad-h">Loan documents, at L&amp;T Finance.</h2><p class="ad-big">I\'m on-site there for Utilitarian Labs. Five of us build software that compares loan documents field by field.</p><p class="ad-p">It is still early.</p>'; },
  rest:async function(g){
    if(!await g.face(20,250)) return;
    g.look('you'); g.play('fold',{fade:.3});
  }});
AD.part(13,{name:'before',html:function(){ return '<h2 class="ad-h">Seven things I made.</h2><p class="ad-p">Each one opens.</p>'; },
  rest:async function(g,k){
    if(!await g.face(35,250)) return;
    k.up('.ad-h'); if(!await g.play('interact',{fade:.25,back:true})) return;
    g.look('you');
  }});

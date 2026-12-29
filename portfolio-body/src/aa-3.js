// Body aa, parts 40 to 44: the two wins, how I work, contact.
(function(){
  var laptop=function(){ return innerWidth>=1000; };
  // without movement he is drawn again when he comes into sight
  var still=function(g){ if(Guy.quiet&&g&&g.dirty) g.play('fold'); };
  // 40: a giant 2 lands beside him
  Hood.part('aa',40,{name:'wins',
    html:function(){ return '<div class="aa-foot"><span class="aa-num" aria-hidden="true">2</span></div><div class="aa-line"></div>'+
      '<div class="aa-col"><h2 class="aa-h"><span class="aa-sr">Two </span>national hackathons won.</h2>'+
      '<div class="aa-rows"><button data-story="sih"><span>Smart India Hackathon, 2024</span>'+Site.ico.arr+'</button><p>Smart Agro Hackathon, 2023</p></div>'+
      '<p class="aa-t">I’ve spoken at Microsoft Season of AI, twice. I was also organising host of three international IEEE conferences, about 900 people in all.</p></div>'; },
    floor:function(k){ return k.box('.aa-line').t; }, from:'there',
    x:function(k){ return laptop()?k.W()*.5+8:k.W()*.66; },
    init:function(el,k){ AA.up(k,'.aa-num'); return {frame:still}; },
    play:async function(g,k){
      if(!await AA.come(g,k,null,laptop()?2:1.6)) return;
      var b=k.box('.aa-num'), mx=b.l+b.w/2;
      g.look(mx,-160); if(!await g.wait(240)) return;
      await AA.drop(k,'.aa-num',{ms:600,from:300}); if(!k.here()||k.g!==g) return;
      if(!await g.walk(g.x+22,{moon:1,speed:1})) return;
      g.look(mx,b.t+b.h*.45); if(!await g.wait(800)) return;
      g.look('you'); if(!await g.play('yes',{back:true})) return;
      g.look('you');
    }});

  // 42: four lines, a white board lands crooked behind the last one, he straightens it
  var L=['Talk to the people who will use it.','Test the scariest part first.','Give it a backup.','Show something working in days.'];
  Hood.part('aa',42,{name:'how',id:'approach',
    html:function(){ return '<div class="aa-col"><h2 class="aa-h">How I work</h2><ol class="aa-ways">'+L.map(function(t,i){ return '<li'+(i===3?' class="aa-plank"><i class="aa-board"></i':'')+'><span>'+t+'</span></li>'; }).join('')+'</ol></div><div class="aa-line"></div>'; },
    floor:function(k){ return k.box('.aa-line').t; }, from:'there',
    x:function(k){ return laptop()?k.box('.aa-plank').r+150:k.W()*.86; },
    init:function(el,k){ AA.up(k,'.aa-board'); return {frame:still}; },
    play:async function(g,k){
      if(Guy.quiet){ g.play('fold'); return; }
      if(!await AA.come(g,k,null,laptop()?2:1.6)) return;
      var e=k.one('.aa-board'), p=k.box('.aa-plank');
      g.look(p.l+p.w*.6,-120); if(!await g.wait(240)) return;
      await AA.drop(k,e,{ms:600,tilt:-7,end:laptop()?-2.4:-4}); if(!k.here()||k.g!==g) return;
      g.look(p.r-20,p.t); if(!await g.wait(300)) return;
      if(/rotate/.test(e.style.transform)){
        if(!await g.walk(p.r+g.h*.3,{speed:.9})) return;
        var c=k.box(e), x=p.r-10, y=c.t;
        g.reach({r:[x,y]},380); if(!await g.wait(520)) return;
        e.style.transition='transform .42s cubic-bezier(.5,0,.3,1)'; e.style.transform='none'; g.reach({r:[x,p.t]},420);
        if(!await g.wait(700)) return;
        g.reach(null); if(!await g.wait(350)) return;
      }
      g.look('you'); if(!await g.face('you')) return;
      g.play('fold');
    }});

  // 44: nothing falls. He looks up all the same, then he sits down
  Hood.part('aa',44,{name:'contact',id:'contact',
    html:function(){ return '<div class="aa-line"></div><div class="aa-col"><h2 class="aa-h">Nothing falls here.</h2>'+
      '<p class="aa-t">If something heavy is coming your way at work, write to me.</p>'+
      '<a class="aa-mail" href="mailto:'+ME.mail+'">'+ME.mail+'</a>'+
      '<p class="aa-t aa-open">Open to forward deployed and applied AI roles, and to freelance work.</p></div>'; },
    floor:function(k){ return k.box('.aa-line').t; }, from:'there', x:function(k){ return k.W()*.5; },
    init:function(el,k){
      var a=k.one('.aa-mail'), on=function(){ if(!k.g) return; var b=k.box(a); k.g.look(b.l+b.w/2,b.t+b.h/2); }, no=function(){ if(k.g) k.g.look('you'); };
      a.addEventListener('pointerenter',on); a.addEventListener('focus',on); a.addEventListener('pointerleave',no); a.addEventListener('blur',no); return {frame:still}; },
    play:async function(g,k){
      if(Guy.quiet){ g.play('fold'); return; }
      if(!await AA.come(g,k,null,laptop()?2:1.6)) return;
      if(!await g.wait(200)) return;
      g.look(g.x,-160); if(!await g.wait(900)) return;
      g.look('you'); if(!await g.wait(400)) return;
      if(!await g.sit({dir:20})) return;
      g.look('you');
    }});
})();

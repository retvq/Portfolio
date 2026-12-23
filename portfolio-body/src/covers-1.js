// Scenes, part 1: UtilPulse, MeetingIQ, the real estate CRM, UtilDraw. The engine is in covers.js.
// Each one starts on a full window and only ever changes it. None of them passes through an empty one.
(function(){
  var X=Covers.kit, act=X.act, turns=X.turns, stack=X.stack, spot=X.spot, hand=X.hand;
  var OK=X.OK, NO=X.NO, CUR=X.CUR, IO=X.IO, rnd=X.rnd, D=Covers.D;
  var HAND='<i class="tap"></i>'+CUR.replace('class="cur"','class="cur" style="left:0;top:0"');
  function av(n){ return '<b class="av">'+n.charAt(0)+'</b>'; }
  function each(a,f){ return a.map(f).join(''); }

  // ------------------------------------------------------------------ UtilPulse
  // Four live screens, the day so far, and a feed that says for every app or site whether it counts as work.
  // Follow the yellow frame: every three seconds one person's screen gets judged.
  var TEAM=['Asha','Rohan','Meera','Kabir'];
  // what was on whose screen: person, what, which rule decided, verdict, its colour
  var FEED=[
    [0,'Chrome','app rule','work','y'],
    [1,'YouTube','website rule','not work','n'],
    [1,'YouTube, Salesforce video','keyword rule','work','y'],
    [3,'Clicks by a script','no real input','ignored','o']
  ];
  // the day per person: from, how long, f focused, m other work, i idle, x off track. Percent of 9:00 to 18:00.
  var DAY=[
    [[0,21,'f'],[21,4,'i'],[25,18,'f'],[43,8,'m'],[51,21,'f']],
    [[0,11,'m'],[11,25,'f'],[36,7,'i'],[43,14,'f'],[57,5,'x'],[62,10,'f']],
    [[0,32,'f'],[32,5,'i'],[37,13,'m'],[50,22,'f']],
    [[0,15,'f'],[15,10,'m'],[25,22,'f'],[47,8,'i'],[55,11,'f'],[66,6,'i']]
  ];
  // the four small screens. Only shapes, the words are in the caption below them.
  function screen(k){
    var o='', i, j, r=rnd(5);
    if(k===0){          // a page in the browser
      o='<rect class="p1" width="160" height="100"/><rect class="p2" width="160" height="14"/><circle class="p3" cx="9" cy="7" r="2.400"/><circle class="p3" cx="17" cy="7" r="2.400"/><rect class="p0" x="30" y="3.500" width="76" height="7" rx="3.500"/><rect class="p2" x="10" y="24" width="34" height="66" rx="4"/><rect class="p5" x="54" y="24" width="58" height="8" rx="3"/>';
      for(i=0;i<4;i++) o+='<rect class="p3" x="54" y="'+(41+i*9)+'" width="'+[92,84,95,60][i]+'" height="3.600" rx="1.800"/>';
      o+='<rect class="p4" x="54" y="80" width="30" height="10" rx="5"/>';
    } else if(k===1||k===4){   // a video, and the same player with a tutorial in it
      o='<rect class="p7" width="160" height="100"/>';
      if(k===1) o+='<circle class="p6" cx="118" cy="26" r="42" opacity=".55"/><circle class="p5" cx="36" cy="92" r="40" opacity=".45"/><circle class="p0" cx="80" cy="46" r="15"/><path class="p7" d="M75.500 38.500l12 7.500-12 7.500z"/>';
      else {
        o+='<rect class="p1" x="16" y="11" width="128" height="68" rx="4"/><rect class="p5" x="25" y="19" width="42" height="7" rx="3"/>';
        for(i=0;i<3;i++) o+='<rect class="'+['p5','p4','p6'][i]+'" x="'+(26+i*40)+'" y="42" width="28" height="16" rx="4"/>'+(i<2?'<rect class="p3" x="'+(54+i*40)+'" y="49" width="12" height="2.500"/>':'');
      }
      o+='<rect class="p6" x="12" y="88" width="136" height="3.500" rx="1.700"/><rect class="'+(k===1?'py':'p4')+'" x="12" y="88" width="'+(k===1?54:78)+'" height="3.500" rx="1.700"/>';
    } else if(k===2){   // a sheet with numbers
      o='<rect class="p1" width="160" height="100"/><rect class="p5" width="160" height="16"/>';
      for(i=0;i<6;i++) for(j=0;j<4;j++) o+='<rect class="'+(j===0?'p3':r()>.72?'p4':'p2')+'" x="'+(9+j*38)+'" y="'+(24+i*12.5)+'" width="'+(j===0?30:32)+'" height="7.500" rx="2"/>';
    } else {            // a list with one button, clicked again and again
      o='<rect class="p1" width="160" height="100"/><rect class="p2" width="160" height="14"/>';
      for(i=0;i<3;i++) o+='<rect class="p2" x="12" y="'+(24+i*15)+'" width="136" height="10" rx="3"/><rect class="p3" x="18" y="'+(27.4+i*15)+'" width="'+[60,44,70][i]+'" height="3.400" rx="1.700"/>';
      o+='<rect class="p4" x="56" y="74" width="48" height="15" rx="7.500"/>';
    }
    return '<svg class="pic" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">'+o+'</svg>';
  }
  function verdict(f){ return '<em class="'+f[4]+'">'+(f[4]==='y'?OK:NO)+f[3]+'</em>'; }
  D.utilpulse={T:12,ttl:'UtilPulse, live team view',smp:1,fit:1,at:2.9,fin:8.2,
    html:function(){
      var strip=[3,2,1,0,3,2,1,0];
      return '<div class="u-h"><h5>Right now</h5><div class="u-n">'+
          '<p><q class="f"></q><b class="fl"><i>5:11<br>5:12</i></b> focused</p>'+
          '<p><q class="i"></q><b class="fl"><i>0:41<br>0:42</i></b> idle</p>'+
          '<p><q class="x"></q><b class="fl"><i>0:17<br>0:18</i></b> off track</p></div></div>'+
        '<div class="u-s">'+each(TEAM,function(n,i){
          var app=['Chrome',stack(['YouTube','Salesforce video']),'Chrome','Not a person'][i];
          return '<div class="u-p"><div class="u-v">'+screen(i)+(i===1?'<div class="u-v2">'+screen(4)+'</div>':'')+(i===3?'<i class="u-c"></i>':'')+'</div><p><b>'+n+'</b><span>'+app+'</span></p></div>';
        })+'<i class="u-f"></i></div>'+
        '<div class="u-d"><div class="u-t"><span>9:00</span><span>12:00</span><span>15:00</span><span>18:00</span></div><div class="u-b">'+
          '<div class="u-rs">'+each(DAY,function(r,i){ return '<div class="u-r">'+av(TEAM[i])+'<p>'+X.seg(r)+'</p></div>'; })+'</div>'+
          '<div class="u-w"><div class="u-w1">'+each(DAY,function(){ return '<div class="u-r"><p></p></div>'; })+'</div></div></div></div>'+
        '<div class="u-e"><h6>Does it count as work?</h6><div class="u-ew"><i class="u-top"></i><ol>'+each(strip,function(k){
          var f=FEED[k];
          return '<li>'+av(TEAM[f[0]])+'<span><b>'+f[1]+'</b><i>'+f[2]+'</i></span>'+verdict(f)+'</li>';
        })+'</ol></div></div>';
    },
    run:function(C){
      var S=[.7,3.7,6.7,9.7], who=[0,1,1,3], up=C.el.querySelectorAll('.u-ew li em'), home=spot(C,'.u-p',0,0)[0];
      function tile(n){ return {transform:'translateX('+(spot(C,C.el.querySelectorAll('.u-p')[n],0,0)[0]-home)+'px)'}; }
      // the feed: eight lines, the lower four are the upper four again, so the loop closes without going back
      act(C,'.u-ew ol',{transform:'translateY(-50%)'},S.map(function(t,i){ return [t,.7,{transform:'translateY(-'+(37.5-i*12.5)+'%)'},IO]; }));
      S.forEach(function(t,i){ act(C,[up[3-i]],{opacity:0,transform:'scale(.6)'},[[t+.75,.4,{opacity:1,transform:'scale(1)'}]]); });
      // the yellow frame goes to whoever is being judged
      act(C,'.u-f',tile(3),[[S[0]-.1,.7,tile(0),IO],[S[1]-.1,.7,tile(1),IO],[S[3]-.1,.8,tile(3),IO]]);
      act(C,'.u-v2',{opacity:0},[[S[2]-.2,.5,{opacity:1}],[11.3,.6,{opacity:0}]]);
      turns(C,'.u-p .stk',[[S[2]-.1,1],[11.3,0]]);
      act(C,'.u-c',{opacity:0,transform:'scale(.3)'},[0,1,2,3,4].reduce(function(m,i){ var t=S[3]+.2+i*.4; return m.concat([[t,0,{opacity:.8,transform:'scale(.3)'}],[t,.36,{opacity:0,transform:'scale(1)'},'ease-out']]); },[]));
      // the day goes on a little with each of them
      act(C,'.u-w',{transform:'translateX(54%)'},S.map(function(t,i){ return [t+.9,1.2,{transform:'translateX('+[57,62,67,72][i]+'%)'},IO]; }).concat([[11.2,.8,{transform:'translateX(54%)'},IO]]));
      [[2,'.u-n p:nth-child(1) i'],[3,'.u-n p:nth-child(2) i'],[1,'.u-n p:nth-child(3) i']].forEach(function(n){
        act(C,n[1],{transform:'translateY(0)'},[[S[n[0]]+1.1,.6,{transform:'translateY(-50%)'},IO],[11.3,.6,{transform:'translateY(0)'},IO]]);
      });
    }};

  // ------------------------------------------------------------------ MeetingIQ
  // Two meetings, one after the other. The yellow marker goes down the four ways to transcribe until one works,
  // then everyone's own minutes land on the right. The first meeting needs three tries, the second one.
  var WAYS=['Teams transcript','Parakeet, on the laptop','Deepgram','Whisper'];
  var MINUTES=[
    [['Asha',['Send the revised quote','Book the next review']],['Rohan',['Fix the export bug']],['Meera',['Share the Q3 numbers','Call the vendor']]],
    [['Asha',['Draft the proposal','Confirm the budget']],['Rohan',['Set up a test login']],['Meera',['Send the contract','Plan the first call']]]
  ];
  function wave(){
    var r=rnd(23), o='', i, h;
    for(i=0;i<46;i++){ h=(.16+.84*Math.abs(Math.sin(i*.41)*Math.sin(i*.13+.6)))*(.45+.55*r())*46; o+='<rect x="'+(i*4+.6)+'" y="'+(25-h/2).toFixed(1)+'" width="2.600" height="'+h.toFixed(1)+'" rx="1.300"/>'; }
    return '<svg viewBox="0 0 184 50" preserveAspectRatio="none">'+o+'</svg>';
  }
  function sheet(m,c){
    var n=m[1].length;
    return '<div class="m-n '+c+'"><p>'+av(m[0])+'<b>'+m[0]+'</b><span>'+n+(n>1?' tasks':' task')+'</span></p><i></i><i></i><ul>'+each(m[1],function(t){ return '<li><s></s>'+t+'</li>'; })+'</ul></div>';
  }
  D.meetingiq={T:16,ttl:'MeetingIQ',smp:1,fit:1,at:.1,fin:7.4,
    html:function(){
      return '<div class="m-c">'+stack(['<h5>Weekly review</h5><small>In the room, 1 hour</small>','<h5>Client call</h5><small>On Teams, 1 hour</small>'],'m-t')+
          '<div class="m-w">'+wave()+'<i class="m-h"></i></div><p class="m-g">'+av('Asha')+av('Rohan')+av('Meera')+'<span>were there</span></p></div>'+
        '<div class="m-l"><h6>Four ways to transcribe</h6><ol><li class="m-d"><i></i></li>'+each(WAYS,function(w,i){
          var a=[['waiting','no'],[NO+'not a Teams call','no'],[OK+'got it','ok']], b=[['waiting','no'],[NO+'failed','no'],[OK+'got it','ok']];
          return '<li class="r'+i+'"><b>'+(i+1)+'</b><p>'+w.replace(', on the laptop','<span class="lg">, on the laptop</span>')+'</p>'+stack((i?b:a).map(function(s){ return '<span class="'+s[1]+'">'+s[0]+'</span>'; }))+'</li>';
        })+'</ol></div>'+
        '<div class="m-o"><h6>Everyone gets their own minutes</h6><div class="m-s">'+each([0,1,2],function(i){
          return '<div>'+sheet(MINUTES[1][i],'')+sheet(MINUTES[0][i],'n1')+sheet(MINUTES[1][i],'n2')+'</div>';
        })+'</div></div>'+
        '<div class="m-e"><svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M4 7.500l8 6 8-6"/></svg><p><span class="lg">First </span>email route</p>'+stack(['<span class="no">waiting</span>','<span class="ok">'+OK+'sent</span>','<span class="no">'+NO+'failed</span>'],'e1')+
          '<p>its backup</p>'+stack(['<span class="no">waiting</span>','<span class="ok">'+OK+'sent</span>'],'e2')+'</div>';
    },
    run:function(C){
      function row(n){ return {transform:'translateY('+n*100+'%)'}; }
      turns(C,'.m-t',[[.5,0],[8.5,1]]);
      act(C,'.m-h',{transform:'translateX(-100%)'},[[1,3.2,{transform:'translateX(0)'},'linear'],[8.5,0,{transform:'translateX(-100%)'}],[9,1.4,{transform:'translateX(0)'},'linear'],[15.2,.7,{transform:'translateX(100%)'},IO]]);
      // the marker: Teams, Parakeet, Deepgram. Later straight back to Teams.
      act(C,'.m-d',row(0),[[1.9,.55,row(1),IO],[3.1,.55,row(2),IO],[8.7,.7,row(0),IO]]);
      act(C,'.m-d i',{transform:'scale(1)'},[1.3,2.6,3.9,9.8].reduce(function(m,t){ return m.concat([[t,.16,{transform:'scale(1.28)'},'ease-out'],[t+.16,.34,{transform:'scale(1)'}]]); },[]));
      turns(C,'.r0 .stk',[[.5,0],[1.3,1],[8.5,0],[9.8,2]]);
      turns(C,'.r1 .stk',[[2.6,1],[8.5,0]]);
      turns(C,'.r2 .stk',[[3.9,2],[8.5,0]]);
      turns(C,'.r3 .stk',[[0,0]]);
      // three sheets land, for this meeting and then for the next
      [['.n1',4.5],['.n2',10.3]].forEach(function(n){
        act(C,n[0],{opacity:0,transform:'translate(-16%,7%) rotate(-2.500deg) scale(.95)'},[[n[1],.7,{opacity:1,transform:'translate(0,0) rotate(0deg) scale(1)'}]],.32);
      });
      // the mail. The second time the first route fails and the backup sends it.
      turns(C,'.e1',[[.5,0],[6.1,1],[8.5,0],[12,2]]);
      turns(C,'.e2',[[.5,0],[12.9,1]]);
    }};

  // ------------------------------------------------------------------ the real estate CRM
  // Pick a floor on the tower, pick a home, read what it costs. Twice, once up and once down the tower.
  var FLOORS=[16,15,14,13,12,11,10,9];
  var STATE={16:'saha',15:'ssah',14:'saha',13:'ssas',12:'hsss',11:'asah',10:'ssha',9:'ssss'}, SAY={s:'Sold',a:'Available',h:'Held'};
  var HOMES={14:[['3 BHK','1.88 Cr'],['2 BHK','1.42 Cr'],['3 BHK','1.86 Cr'],['2 BHK','1.41 Cr']],11:[['3 BHK','1.78 Cr'],['2 BHK','1.37 Cr'],['3 BHK','1.76 Cr'],['2 BHK','1.36 Cr']]};
  // label, flat 1103, flat 1402, in lakh rupees (100 lakh = 1 Cr). They add up.
  var COST=[['Base price',148,116],['Floor rise',4,6.5],['Parking',5,5],['Taxes',14.2,10.8],['Other charges',4.8,3.7]];
  function lakh(n){ return n>=100?(n/100).toFixed(2)+' Cr':n.toFixed(1)+' L'; }
  function homes(f){
    return '<div>'+each(HOMES[f],function(h,i){ var s=STATE[f].charAt(i); return '<div class="b-f '+s+'"><b>'+f+'0'+(i+1)+'</b><span>'+h[0]+'</span><strong>'+h[1]+'</strong><em>'+SAY[s]+'</em></div>'; })+'</div>';
  }
  D.crm={T:15,ttl:'Inventory, one tower',smp:1,fit:1,at:.1,fin:7,
    html:function(){
      return '<div class="b-t"><i class="b-n1"></i><i class="b-n2"></i><div class="b-w"><i class="b-r"></i><div class="b-fl"><i class="b-on"></i>'+each(FLOORS,function(f){
          return '<p class="f'+f+'"><b>'+f+'</b>'+each(STATE[f].split(''),function(s){ return '<i class="'+s+'"></i>'; })+'</p>';
        })+'</div></div><p class="b-k"><span><q class="a"></q>Available</span><span><q class="h"></q>Held</span><span><q class="s"></q>Sold</span></p></div>'+
        '<div class="b-p"><div class="b-hd">'+stack(['<h5>Floor 11</h5>','<h5>Floor 14</h5>'],'k1')+'<span>price changes floor by floor</span></div>'+
        '<div class="b-u">'+stack([homes(11),homes(14)],'k2')+'<i class="b-ring"></i></div>'+
        '<div class="b-c"><h6>Cost sheet, '+stack(['flat 1103','flat 1402'],'k3')+'</h6><ul>'+each(COST,function(c){
          return '<li><span>'+c[0]+'</span><i><s style="width:'+Math.max(5,c[1]/1.55)+'%"></s></i>'+stack([lakh(c[1]),lakh(c[2])],'k4')+'</li>';
        })+'</ul><p class="b-s"><span>All in</span>'+stack(['INR 1.76 Cr','INR 1.42 Cr'],'k5')+'</p></div></div>'+HAND;
    },
    run:function(C){
      function q(s){ return C.el.querySelector(s); }
      var y11=spot(C,'.f11',0,0)[1], y14=spot(C,'.f14',0,0)[1], u=q('.b-u'), h11=u.querySelectorAll('.k2>span:nth-child(1) .b-f')[2], h14=u.querySelectorAll('.k2>span:nth-child(2) .b-f')[1];
      function ring(e,o){ var p=spot(C,e,0,0), b=spot(C,u,0,0); return {opacity:o,transform:'translate('+(p[0]-b[0])+'px,'+(p[1]-b[1])+'px)'}; }
      var r=q('.b-ring'); r.style.width=h11.offsetWidth+'px'; r.style.height=h11.offsetHeight+'px';
      q('.b-on').style.top=q('.f11').offsetTop+'px'; q('.b-on').style.height=q('.f11').offsetHeight+'px';
      hand(C,spot(C,'.b-s',.62,.9),[[1.5,spot(C,'.f14',.66,.6),1],[4,spot(C,h14,.62,.7),1],[5.6,spot(C,'.b-s',.62,.9)],[8.9,spot(C,'.f11',.66,.6),1],[11.4,spot(C,h11,.62,.7),1]]);
      // the lit floor
      act(C,'.b-on',{transform:'translateY(0)'},[[1.65,.6,{transform:'translateY('+(y14-y11)+'px)'},IO],[9.05,.6,{transform:'translateY(0)'},IO]]);
      turns(C,'.k1',[[1.9,1],[9.3,0]]);
      turns(C,'.k2',[[2,1],[9.4,0]]);
      act(C,'.b-ring',ring(h11,1),[[1.7,.25,{opacity:0}],[4,0,ring(h14,0)],[4.15,.25,{opacity:1}],[9.1,.25,{opacity:0}],[11.4,0,ring(h11,0)],[11.55,.25,{opacity:1}]]);
      // the cost sheet follows line by line, the total last
      turns(C,'.k3',[[4.3,1],[11.7,0]]);
      turns(C,'.k4',[[4.45,1],[11.85,0]],.14);
      turns(C,'.k5',[[5.3,1],[12.7,0]]);
      act(C,'.b-c s',{transform:'scaleX(1)'},function(e,i){ var c=COST[i], b={transform:'scaleX('+(Math.max(5,c[2]/1.55)/Math.max(5,c[1]/1.55)).toFixed(3)+')'}; return [[4.45,.7,b],[11.85,.7,{transform:'scaleX(1)'}]]; },.14);
    }};

  // ------------------------------------------------------------------ UtilDraw
  // One sentence, three versions with a score, one of them picked, then a single block of it changed.
  // Blocks are [x, y, label, look] in percent of the paper, lines are paths on the same grid, arrows are [x, y, where to].
  var CHARTS=[
    {b:[[12,27,'New lead',''],[37.300,27,'Qualify',''],[62.700,27,'Approve?','q'],[88,27,'Won','w'],[62.700,75,'Follow up',''],[88,75,'Hand over','']],
     l:['M12 27H88','M88 27V75','M62.700 27V75H37.300V27'], a:[[26.6,27,'r'],[52,27,'r'],[77.400,27,'r'],[88,60,'d'],[62.700,60,'d'],[37.300,42,'u']]},
    {b:[[12,50,'New lead',''],[37.300,50,'Approve?','q'],[62.700,24,'Qualify',''],[88,24,'Won','w'],[62.700,76,'Follow up',''],[88,76,'Close','']],
     l:['M12 50H37.300','M37.300 50V24H88','M37.300 50V76H88'], a:[[26.6,50,'r'],[52,24,'r'],[52,76,'r'],[77.400,24,'r'],[77.400,76,'r']]},
    {b:[[50,16,'New lead',''],[17,50,'Qualify',''],[50,50,'Approve?','q'],[83,50,'Follow up',''],[50,84,'Won','w'],[83,84,'Close','']],
     l:['M50 16V84','M50 32H17V50','M50 32H83V84'], a:[[50,37,'d'],[17,37,'d'],[83,37,'d'],[50,71,'d'],[83,71,'d']]}
  ];
  var SURE=[92,81,74];
  function chart(k,small){
    var c=CHARTS[k];
    return '<div class="d-g g'+k+'"><svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none">'+each(c.l,function(d){ return '<path d="'+d+'"/>'; })+'</svg>'+
      (small?'':each(c.a,function(a){ return '<i class="ar '+a[2]+'" style="left:'+a[0]+'%;top:'+a[1]+'%"></i>'; }))+
      each(c.b,function(b){ return '<div class="bk '+b[3]+'" style="left:'+b[0]+'%;top:'+b[1]+'%">'+(small?'':'<span>'+b[2]+'</span>')+'</div>'; })+'</div>';
  }
  D.utildraw={T:15,ttl:'UtilDraw',smp:1,fit:1,at:.1,fin:12,
    html:function(){
      var say='Lead to opportunity flow, with an approval step', ask='Two people must approve';
      return '<div class="d-q"><svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0013 0M12 18v3"/></svg><p>'+say+'<i>'+say+'</i></p></div>'+
        '<div class="d-r">'+each(SURE,function(n,i){ return '<div class="d-v">'+chart(i,1)+'<p><b>'+n+'%</b> sure</p></div>'; })+'<i class="d-f"></i></div>'+
        '<div class="d-p"><div class="d-z">'+chart(2)+chart(1)+chart(0)+'<div class="bk q2" style="left:62.700%;top:27%"><span>Two approve?</span></div><i class="bk d-s" style="left:62.700%;top:27%"></i></div>'+
        '<div class="d-a"><u>'+OK+'</u>'+stack(['Version 3, 74% sure','Version 2, 81% sure','Version 1, picked','<i class="ph">'+ask+'</i><i class="ink">'+ask+'</i>','Only that block changed'])+'</div></div>'+HAND;
    },
    run:function(C){
      function q(s){ return C.el.querySelector(s); }
      var v=C.el.querySelectorAll('.d-v'), r=q('.d-r'), o=spot(C,r,0,0), f=q('.d-f'), block=spot(C,'.d-s',.72,.7);
      f.style.width=v[0].offsetWidth+'px'; f.style.height=v[0].offsetHeight+'px';
      function on(n){ var p=spot(C,v[n],0,0); return {transform:'translate('+(p[0]-o[0])+'px,'+(p[1]-o[1])+'px)'}; }
      // the sentence is spoken: it is always there, the voice inks it in
      act(C,'.d-q i',{clipPath:'inset(0 100% 0 0)',opacity:1},[[.4,1.7,{clipPath:'inset(0 0% 0 0)'},'linear'],[13.9,.6,{opacity:0}]]);
      act(C,'.d-q svg',{transform:'scale(1)'},[.4,.85,1.3,1.75].reduce(function(m,t){ return m.concat([[t,.2,{transform:'scale(1.22)'}],[t+.2,.24,{transform:'scale(1)'}]]); },[]));
      // three versions answer, one after the other
      [0,1,2].forEach(function(i){ act(C,[v[i]],{transform:'translateY(0)'},[[2.1+i*.16,.24,{transform:'translateY(-5px)'},'ease-out'],[2.34+i*.16,.4,{transform:'translateY(0)'}]]); });
      // look at the second, take the first, then click one block of it
      hand(C,spot(C,'.d-p',.86,.90),[[3.7,spot(C,v[1],.62,.62)],[5.3,spot(C,v[0],.62,.62),1],[7.6,block,1],[10.6,spot(C,'.d-p',.86,.90)]]);
      act(C,'.d-f',on(2),[[3.6,.45,on(1),IO],[5.2,.45,on(0),IO],[14,.7,on(2),IO]]);
      act(C,'.d-z .g2',{opacity:1},[[3.7,.4,{opacity:0}],[14.1,.6,{opacity:1}]]);
      act(C,'.d-z .g1',{opacity:0},[[3.7,.4,{opacity:1}],[5.4,.4,{opacity:0}]]);
      act(C,'.d-z .g0',{opacity:0,transform:'scale(.97)'},[[5.4,.55,{opacity:1,transform:'scale(1)'}],[14.1,.6,{opacity:0}]]);
      act(C,'.d-s',{opacity:0,transform:'translate(-50%,-50%) scale(1.15)'},[[7.75,.35,{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],[14,.5,{opacity:0}]]);
      act(C,'.q2',{opacity:0,transform:'translate(-50%,-50%) scale(.9)'},[[10,.5,{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],[14,.5,{opacity:0}]]);
      turns(C,'.d-a .stk',[[3.7,1],[5.6,2],[7.9,3],[10.3,4],[14.1,0]]);
      act(C,'.d-a .ink',{clipPath:'inset(0 100% 0 0)'},[[8.3,1.3,{clipPath:'inset(0 0% 0 0)'},'linear']]);
      act(C,'.d-a u',{opacity:0},[[5.6,.3,{opacity:1}],[7.8,.2,{opacity:0}],[10.3,.3,{opacity:1}],[14,.4,{opacity:0}]]);
    }};
})();

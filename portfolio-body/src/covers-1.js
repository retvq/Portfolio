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
  // Follow the frame: every three seconds one person's screen gets judged.
  var TEAM=['Asha','Rohan','Meera','Kabir'];
  // what was on whose screen: person, what, which rule decided, verdict, its colour
  var FEED=[
    [0,'Chrome','app rule','work','y'],
    [1,'YouTube','website rule','not work','n'],
    [1,'<span class="yt">YouTube, </span>Salesforce video','<span class="yt2">YouTube, </span>keyword rule','work','y'],
    [3,'Clicks by a script','no real input','ignored','o']
  ];
  // the day per person: from, how long, f focused, i idle, x off track. Percent of 9:00 to 18:00.
  var DAY=[
    [[0,21,'f'],[21,4,'i'],[25,24,'f'],[49,3,'i'],[52,20,'f']],
    [[0,13,'f'],[13,3,'i'],[16,20,'f'],[36,7,'i'],[43,14,'f'],[57,5,'x'],[62,10,'f']],
    [[0,32,'f'],[32,5,'i'],[37,18,'f'],[55,17,'i']],
    [[0,9,'x'],[9,16,'f'],[25,4,'i'],[29,18,'f'],[47,5,'i'],[52,15,'f'],[67,5,'i']]
  ];
  // How far the day is before the first verdict and after each of the four, and the team's average up to there.
  var NOW=[54,57,62,67,72];
  function total(c){
    return '<b class="fl"><i>'+NOW.map(function(p){
      var n=0;
      DAY.forEach(function(r){ r.forEach(function(s){ if(s[2]===c) n+=Math.max(0,Math.min(p,s[0]+s[1])-s[0]); }); });
      n=Math.round(n/4*5.4);      // one percent of nine hours is 5.4 minutes
      return Math.floor(n/60)+':'+('0'+n%60).slice(-2);
    }).join('<br>')+'</i></b>';
  }
  // the four small screens. Only shapes, the words are in the caption below them.
  // Tiles can be wide or square, so everything that matters stays inside x 24..136, y 12..88.
  function bar_(c,x,y,w,h,r){ return '<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?h/2:r)+'"/>'; }
  function screen(k){
    var o=bar_('p1',0,0,160,100,0), i, j, r=rnd(5);
    if(k==='page'){
      o+=bar_('p2',0,0,160,20,0)+bar_('p0',30,7,74,8)+bar_('p5',28,30,44,8,3)+bar_('p6',92,30,42,36,4)+bar_('p4',28,74,30,11);
      [54,48,55,34].forEach(function(w,i){ o+=bar_('p3',28,45+i*7,w,3); });
    } else if(k==='video'){
      o=bar_('p7',0,0,160,100,0)+'<circle class="p5" cx="122" cy="18" r="46"/><circle class="p8" cx="30" cy="100" r="44"/><circle class="p0" cx="80" cy="46" r="16"/><path class="p7" d="M75 38l13 8-13 8z"/>'+bar_('p8',26,80,108,4)+bar_('py',26,80,40,4);
    } else if(k==='lesson'){
      o=bar_('p7',0,0,160,100,0)+bar_('p1',26,14,108,56,4)+bar_('p5',34,21,40,6,3);
      ['p5','p4','p6'].forEach(function(c,i){ o+=bar_(c,34+i*34,40,24,16,4)+(i<2?bar_('p3',59+i*34,46.7,8,2.6):''); });
      o+=bar_('p8',26,80,108,4)+bar_('p6',26,80,64,4);
    } else if(k==='sheet'){
      o+=bar_('p6',0,0,160,20,0);
      for(i=0;i<6;i++) for(j=0;j<4;j++) o+=bar_(j===0?'p3':r()>.76?'p6':'p2',25+j*28.5,28+i*10.5,25,6,2);
    } else {
      o+=bar_('p2',0,0,160,20,0);
      [58,42,66].forEach(function(w,i){ o+=bar_('p2',26,27+i*13,108,9,3)+bar_('p3',31,30+i*13,w,3); });
      o+=bar_('p4',56,69,48,16);
    }
    return '<svg class="pic" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice">'+o+'</svg>';
  }
  function verdict(f){ return '<em class="'+f[4]+'">'+(f[4]==='y'?OK:NO)+f[3]+'</em>'; }
  D.utilpulse={T:12,ttl:'UtilPulse, team view',smp:1,fit:1,at:2.9,fin:8.2,
    html:function(){
      var strip=[3,2,1,0,3,2,1,0];
      return '<div class="u-h"><h5>Right now</h5><div class="u-n">'+
          '<span class="u-g">Average per person</span><p><q class="f"></q>'+total('f')+' focused</p>'+
          '<p><q class="i"></q>'+total('i')+' idle</p>'+
          '<p><q class="x"></q>'+total('x')+' off track</p></div></div>'+
        '<div class="u-s">'+each(TEAM,function(n,i){
          var app=['Chrome',stack(['YouTube','Salesforce<span class="yt"> video</span>'],'s1'),'idle, 4 min',stack(['Chrome','scripted clicks'],'s2')][i];
          return '<div class="u-p"><div class="u-v">'+screen(['page','video','sheet','form'][i])+(i===1?'<div class="u-v2">'+screen('lesson')+'</div>':'')+(i===3?'<i class="u-c"></i>':'')+'</div><p><b>'+n+'</b><span>'+app+'</span></p></div>';
        })+'<i class="u-f"><i></i></i></div>'+
        '<div class="u-d"><div class="u-t"><span>9:00</span><span>12:00</span><span>15:00</span><span>18:00</span></div><div class="u-b">'+
          '<div class="u-rs">'+each(DAY,function(r,i){ return '<div class="u-r">'+av(TEAM[i])+'<p class="u-dy">'+X.seg(r)+'</p></div>'; })+'</div>'+
          '<div class="u-w"><div class="u-w1">'+each(DAY,function(){ return '<div class="u-r"><div class="u-dy"></div></div>'; })+'</div></div></div></div>'+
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
      // the frame goes to whoever is being judged. It is yellow only while the answer is no.
      act(C,'.u-f i',{opacity:0},[[S[1]+.5,.4,{opacity:1}],[S[2]+.6,.4,{opacity:0}]]);
      act(C,'.u-f',tile(3),[[S[0]-.1,.7,tile(0),IO],[S[1]-.1,.7,tile(1),IO],[S[3]-.1,.8,tile(3),IO]]);
      act(C,'.u-v2',{opacity:0},[[S[2]-.2,.5,{opacity:1}],[11.3,.6,{opacity:0}]]);
      turns(C,'.s1',[[S[2]-.1,1],[11.3,0]]);
      turns(C,'.s2',[[S[0],0],[S[3],1]]);
      act(C,'.u-c',{opacity:0,transform:'scale(.3)'},[0,1,2,3,4].reduce(function(m,i){ var t=S[3]+.2+i*.4; return m.concat([[t,0,{opacity:.8,transform:'scale(.3)'}],[t,.36,{opacity:0,transform:'scale(1)'},'ease-out']]); },[]));
      // the day goes on a little with each of them, and the totals with it
      act(C,'.u-w',{transform:'translateX('+NOW[0]+'%)'},S.map(function(t,i){ return [t+.9,1.2,{transform:'translateX('+NOW[i+1]+'%)'},IO]; }).concat([[11.2,.8,{transform:'translateX('+NOW[0]+'%)'},IO]]));
      act(C,'.u-n .fl i',{transform:'translateY(0)'},S.map(function(t,i){ return [t+1.1,.6,{transform:'translateY(-'+(i+1)*20+'%)'},IO]; }).concat([[11.2,.8,{transform:'translateY(0)'},IO]]));
    }};

  // ------------------------------------------------------------------ MeetingIQ
  // Two meetings, one after the other. The yellow marker goes down the four ways to transcribe until one works,
  // then everyone's own minutes land on the right. The first meeting needs three tries, the second one.
  var WAYS=[['Teams transcript','when the call is on Teams'],['Parakeet<span class="x-l">, on the laptop</span>','the audio never leaves it'],['Deepgram','takes over if that fails'],['Whisper','the last resort']];
  // per meeting: who, the one line that matters to them, their tasks
  var MINUTES=[
    [['Asha','You own the quote.',['Send the revised quote','Book the next review']],['Rohan','One bug blocks the demo.',['Fix the export bug']],['Meera','Finance asked for numbers.',['Share the Q3 numbers','Call the vendor']]],
    [['Asha','They want it in writing.',['Draft the proposal','Confirm the budget']],['Rohan','They will try it on Friday.',['Set up a test login']],['Meera','Ready to sign.',['Send the contract','Plan the first call']]]
  ];
  function wave(){
    var r=rnd(23), o='', i, h;
    for(i=0;i<34;i++){
      h=Math.max(7,(.2+.8*Math.abs(Math.sin(i*.52+.3)*Math.cos(i*.17)))*(.5+.5*r())*100);
      o+='<rect x="'+(i*5+.75)+'" y="'+(50-h/2).toFixed(1)+'" width="3.500" height="'+h.toFixed(1)+'" rx="1.750"/>';
    }
    return '<svg viewBox="0 0 170 100" preserveAspectRatio="none">'+o+'</svg>';
  }
  function sheet(m,c){
    var n=m[2].length;
    return '<div class="m-n '+c+'"><p>'+av(m[0])+'<b>'+m[0]+'</b><span>'+n+(n>1?' tasks':' task')+'</span></p><em>'+m[1]+'</em><ul>'+each(m[2],function(t){ return '<li><s></s>'+t+'</li>'; })+'</ul></div>';
  }
  D.meetingiq={T:16,ttl:'MeetingIQ',smp:1,fit:1,at:.1,fin:7.4,
    html:function(){
      return '<div class="m-c">'+stack(['<h5>Weekly review</h5><small>In the room, 1 hour</small>','<h5>Client call</h5><small>On Teams, 1 hour</small>'],'m-t')+
          '<div class="m-w">'+wave()+'<i class="m-h"></i></div><p class="m-g">'+av('Asha')+av('Rohan')+av('Meera')+'<span>were there</span></p></div>'+
        '<div class="m-l"><h6>Four ways to transcribe</h6><ol><li class="m-d"><i></i></li>'+each(WAYS,function(w,i){
          var wait=['<b>waiting</b>','no'], good=[OK+'<b>got it</b>','ok'], a=[wait,[NO+'<b>not a Teams call</b>','no'],good], b=[wait,[NO+'<b>failed</b>','no'],good];
          return '<li class="r'+i+'"><b>'+(i+1)+'</b><p>'+w[0]+'</p><small>'+w[1]+'</small>'+stack((i?b:a).map(function(s){ return '<span class="'+s[1]+'">'+s[0]+'</span>'; }))+'</li>';
        })+'</ol></div>'+
        '<div class="m-o"><h6>Everyone gets their own minutes</h6><div class="m-s">'+each([0,1,2],function(i){
          return '<div>'+sheet(MINUTES[1][i],'n0')+sheet(MINUTES[0][i],'n1')+sheet(MINUTES[1][i],'n2')+'</div>';
        })+'</div></div>'+
        '<div class="m-e"><svg class="ic" viewBox="0 0 24 24"><rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M4 7.500l8 6 8-6"/></svg><p>Email</p>'+stack(['<span class="no">waiting</span>','<span class="ok">'+OK+'sent</span>','<span class="no">'+NO+'failed</span>'],'e1')+
          '<p>Backup<span class="x-l"> route</span></p>'+stack(['<span class="no">waiting</span>','<span class="ok">'+OK+'sent</span>'],'e2')+'</div>';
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
      // once a sheet lies still the one under it goes, so edges and shadows never add up
      // beside the list they slide over from it, under the list (narrow windows) they drop down from it
      var side=C.scr.clientWidth>=520, flat={transform:'translate(0%,0%) rotate(0deg)'},
          away={opacity:0,transform:side?'translate(-26%,8%) rotate(-2.500deg)':'translate(0%,-30%) rotate(-1.500deg)'},
          lift={opacity:1,transform:side?'translate(-21%,6.500%) rotate(-2deg)':'translate(0%,-24%) rotate(-1.200deg)'};
      act(C,'.n0',{opacity:1,transform:flat.transform},[[5.3,.3,{opacity:0}]],.34);
      act(C,'.n1',away,[[4.5,.13,lift,'linear'],[4.63,.62,flat],[11.1,.3,{opacity:0}]],.34);
      act(C,'.n2',away,[[10.3,.13,lift,'linear'],[10.43,.62,flat]],.34);
      // the mail. The second time the first route fails and the backup sends it.
      turns(C,'.e1',[[.5,0],[6.1,1],[8.5,0],[12,2]]);
      turns(C,'.e2',[[.5,0],[12.9,1]]);
    }};

  // ------------------------------------------------------------------ the real estate CRM
  // Pick a floor on the tower, pick a home, read what it costs. Twice, once up and once down the tower.
  var FLOORS=[16,15,14,13,12,11,10,9];
  var STATE={16:'saha',15:'ssah',14:'saha',13:'ssas',12:'hsss',11:'asah',10:'ssha',9:'ssss'}, SAY={s:'Sold',a:'Available',h:'Held'};
  var HOMES={14:[['3 BHK','1.88 Cr'],['2 BHK','1.42 Cr'],['3 BHK','1.86 Cr'],['2 BHK','1.41 Cr']],11:[['3 BHK','1.78 Cr'],['2 BHK','1.37 Cr'],['3 BHK','1.76 Cr'],['2 BHK','1.36 Cr']]};
  // label, flat 1103, flat 1402, in lakh rupees (100 lakh = 1 Cr), and where it shows. They add up to the total.
  var COST=[['Base price',148,116,''],['Floor rise',4,6.5,'r1'],['Parking',5,5,'big'],['Taxes',14.2,10.8,'big'],['Other charges',4.8,3.7,'big'],['Taxes and extras',24,19.5,'sml'],['Everything else',28,26,'xs']], ALL=[176,142];
  function lakh(n){ return n>=100?(n/100).toFixed(2)+' Cr':n.toFixed(1)+' L'; }
  // each line of the cost sheet starts where the one above it ended, like stairs up to the total
  function stairs(k){
    var from=0;
    return '<div class="b-st">'+each(COST.slice(0,5),function(c){ var o='<i><s style="left:'+(from/1.76).toFixed(2)+'%;width:'+(c[k]/1.76).toFixed(2)+'%"></s></i>'; from+=c[k]; return o; })+'</div>';
  }
  function homes(f){
    return '<div>'+each(HOMES[f],function(h,i){ var s=STATE[f].charAt(i); return '<div class="b-f '+s+'"><b>'+f+'0'+(i+1)+'</b><span>'+h[0]+'</span><strong>'+h[1]+'</strong><em>'+SAY[s]+'</em></div>'; })+'</div>';
  }
  D.crm={T:17,ttl:'Inventory, one tower',smp:1,fit:1,at:.1,fin:7,
    html:function(){
      return '<div class="b-t"><i class="b-n1"></i><i class="b-n2"></i><div class="b-w"><i class="b-r"></i><div class="b-fl"><i class="b-on"></i>'+each(FLOORS,function(f){
          return '<p class="f'+f+'"><b>'+f+'</b>'+each(STATE[f].split(''),function(s){ return '<i class="'+s+'"></i>'; })+'</p>';
        })+'</div></div><p class="b-k"><span><q class="a"></q>Available</span><span><q class="h"></q>Held</span><span><q class="s"></q>Sold</span></p></div>'+
        '<div class="b-p"><div class="b-hd">'+stack(['<h5>Floor 11</h5>','<h5>Floor 14</h5>'],'k1')+'<span>price changes floor by floor</span></div>'+
        '<div class="b-u">'+stack([homes(11),homes(14)],'k2')+'<i class="b-ring"></i></div>'+
        '<div class="b-c"><h6>Cost sheet, '+stack(['flat 1103','flat 1402'],'k3')+'</h6><ul>'+stairs(1)+stairs(2)+each(COST,function(c){
          return '<li class="'+c[3]+'"><span>'+c[0]+'</span>'+stack([lakh(c[1]),lakh(c[2])],'k4')+'</li>';
        })+'</ul><p class="b-s"><span>All in</span>'+stack(['INR 1.76 Cr','INR 1.42 Cr'],'k5')+'</p></div></div>'+HAND;
    },
    run:function(C){
      function q(s){ return C.el.querySelector(s); }
      var y11=spot(C,'.f11',0,0)[1], y14=spot(C,'.f14',0,0)[1], u=q('.b-u'), h11=u.querySelectorAll('.k2>span:nth-child(1) .b-f')[2], h14=u.querySelectorAll('.k2>span:nth-child(2) .b-f')[1];
      function ring(e,o){ var p=spot(C,e,0,0), b=spot(C,u,0,0); return {opacity:o,transform:'translate('+(p[0]-b[0])+'px,'+(p[1]-b[1])+'px)'}; }
      var r=q('.b-ring'); r.style.width=h11.offsetWidth+'px'; r.style.height=h11.offsetHeight+'px';
      q('.b-on').style.top=q('.f11').offsetTop+'px'; q('.b-on').style.height=q('.f11').offsetHeight+'px';
      hand(C,spot(C,h11,.80,.62),[[1.5,spot(C,'.f14',.66,.6),1],[4,spot(C,h14,.80,.62),1],[10.9,spot(C,'.f11',.66,.6),1],[13.4,spot(C,h11,.80,.62),1]]);
      // the lit floor
      act(C,'.b-on',{transform:'translateY(0)'},[[1.65,.6,{transform:'translateY('+(y14-y11)+'px)'},IO],[11.05,.6,{transform:'translateY(0)'},IO]]);
      turns(C,'.k1',[[1.9,1],[11.3,0]]);
      // the other floor's flats fade in over these, so the four cards never leave the window
      act(C,'.k2>span:nth-child(2)',{opacity:0},[[1.95,.35,{opacity:1}],[11.35,.35,{opacity:0}]]);
      act(C,'.b-ring',ring(h11,1),[[1.7,.25,{opacity:0}],[4,0,ring(h14,0)],[4.15,.25,{opacity:1}],[11.1,.25,{opacity:0}],[13.4,0,ring(h11,0)],[13.55,.25,{opacity:1}]]);
      // the cost sheet follows line by line, the total last
      turns(C,'.k3',[[4.3,1],[13.7,0]]);
      turns(C,'.k4',[[4.45,1],[13.85,0]],.14);
      turns(C,'.k5',[[5.3,1],[14.7,0]]);
      act(C,'.b-st:nth-child(1)',{opacity:1},[[4.5,.6,{opacity:0}],[13.9,.6,{opacity:1}]]);
      act(C,'.b-st:nth-child(2)',{opacity:0},[[4.5,.6,{opacity:1}],[13.9,.6,{opacity:0}]]);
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
     l:['M50 16V84','M50 32H17V50','M50 32H83V84'], a:[[50,37,'d'],[17,37,'d'],[83,37,'d'],[50,71,'d'],[83,71,'d']]},
    // version 3 again, in two rows instead of three, for a board that is low
    {b:[[50,27,'New lead',''],[17,27,'Qualify',''],[17,75,'Approve?','q'],[83,27,'Follow up',''],[50,75,'Won','w'],[83,75,'Close','']],
     l:['M17 27H83','M17 27V75H50','M83 27V75'], a:[[29.500,27,'l'],[70.500,27,'r'],[17,60,'d'],[37.500,75,'r'],[83,60,'d']]}
  ];
  var SURE=[92,81,74];
  function chart(k,small){
    if(k===2) return draw(2,small,'g2 hi')+draw(3,small,'g2 lo');
    return draw(k,small,'g'+k);
  }
  function draw(k,small,cls){
    var c=CHARTS[k];
    return '<div class="d-g '+cls+'"><svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none">'+each(c.l,function(d){ return '<path d="'+d+'"/>'; })+'</svg>'+
      (small?'':each(c.a,function(a){ return '<i class="ar '+a[2]+'" style="left:'+a[0]+'%;top:'+a[1]+'%"></i>'; }))+
      each(c.b,function(b){ return '<div class="bk '+b[3]+'" style="left:'+b[0]+'%;top:'+b[1]+'%">'+(small?'':'<span>'+b[2]+'</span>')+'</div>'; })+'</div>';
  }
  D.utildraw={T:15,ttl:'UtilDraw',smp:1,fit:1,at:.1,fin:12,
    html:function(){
      var say='Lead <span class="x-l">to opportunity </span>flow, with an approval step', ask='Two people must approve this';
      return '<div class="d-q"><svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0013 0M12 18v3"/></svg><p>'+say+'<i>'+say+'</i></p></div>'+
        '<div class="d-r">'+each(SURE,function(n,i){ return '<div class="d-v">'+chart(i,1)+'<p><b>'+n+'%</b> sure</p></div>'; })+'<i class="d-f"></i></div>'+
        '<div class="d-p"><div class="d-z">'+chart(2)+chart(1)+chart(0)+'<div class="bk q2" style="left:62.700%;top:27%"><span>Two must approve</span></div><i class="bk d-s" style="left:62.700%;top:27%"></i></div>'+
        '<div class="d-a"><u>'+OK+'</u>'+stack(['Version 3, 74% sure','Version 2, 81% sure','Version 1, picked','<i class="d-ph">'+ask+'</i><i class="d-ink">'+ask+'</i>','Only that block changed'])+'</div></div>'+HAND;
    },
    run:function(C){
      function q(s){ return C.el.querySelector(s); }
      var v=C.el.querySelectorAll('.d-v'), r=q('.d-r'), o=spot(C,r,0,0), f=q('.d-f'), block=spot(C,'.d-s',.30,.22);
      f.style.width=v[0].offsetWidth+'px'; f.style.height=v[0].offsetHeight+'px';
      function on(n,up){ var p=spot(C,v[n],0,0); return {transform:'translate('+(p[0]-o[0])+'px,'+(p[1]-o[1]+(up||0))+'px)'}; }
      // the sentence is spoken: it is always there, the voice inks it in
      act(C,'.d-q i',{clipPath:'inset(0 100% 0 0)',opacity:1},[[.4,1.7,{clipPath:'inset(0 0% 0 0)'},'linear'],[13.9,.6,{opacity:0}]]);
      act(C,'.d-q svg',{transform:'scale(1)'},[.4,.85,1.3,1.75].reduce(function(m,t){ return m.concat([[t,.2,{transform:'scale(1.22)'}],[t+.2,.24,{transform:'scale(1)'}]]); },[]));
      // three versions answer, one after the other
      [0,1,2].forEach(function(i){ act(C,[v[i]],{transform:'translateY(0)'},[[2.1+i*.16,.24,{transform:'translateY(-5px)'},'ease-out'],[2.34+i*.16,.4,{transform:'translateY(0)'}]]); });
      // look at the second, take the first, then click one block of it
      hand(C,spot(C,'.d-p',.78,.92),[[3.7,spot(C,v[1],.80,.42)],[5.3,spot(C,v[0],.80,.42),1],[7.6,block,1],[10.6,spot(C,'.d-p',.78,.92)]]);
      act(C,'.d-f',on(2),[[2.42,.24,on(2,-5),'ease-out'],[2.66,.4,on(2)],[3.6,.45,on(1),IO],[5.2,.45,on(0),IO],[14,.7,on(2),IO]]);
      act(C,'.d-z .g2',{opacity:1},[[3.7,.24,{opacity:0}],[14.16,.4,{opacity:1}]]);
      act(C,'.d-z .g1',{opacity:0},[[3.76,.34,{opacity:1}],[5.4,.24,{opacity:0}]]);
      act(C,'.d-z .g0',{opacity:0,transform:'scale(.97)'},[[5.46,.4,{opacity:1,transform:'scale(1)'}],[14.1,.24,{opacity:0}]]);
      act(C,'.d-s',{opacity:0,transform:'translate(-50%,-50%) scale(1.15)'},[[7.75,.35,{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],[14.05,.2,{opacity:0}]]);
      act(C,'.q2',{opacity:0,transform:'translate(-50%,-50%) scale(.9)'},[[10,.5,{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],[14.05,.2,{opacity:0}]]);
      turns(C,'.d-a .stk',[[3.7,1],[5.6,2],[7.9,3],[10.3,4],[14.1,0]]);
      act(C,'.d-a .d-ink',{clipPath:'inset(0 100% 0 0)'},[[8.3,1.3,{clipPath:'inset(0 0% 0 0)'},'linear']]);
      act(C,'.d-a u',{opacity:0},[[5.6,.3,{opacity:1}],[7.8,.2,{opacity:0}],[10.3,.3,{opacity:1}],[14,.4,{opacity:0}]]);
    }};
})();

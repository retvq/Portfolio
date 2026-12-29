# Brief: the guy in the hoodie lives on the whole page

SCRATCH is any folder outside the repo for pictures and worktrees.

## What Ritvik said about the ten pages with the little man
The idea of a person living on the page is good. The way he was animated was very bad. He was only there at the projects, not across the whole site. He looked like a doctor. So: use the guy from the middle of the header picture, in the outfit he has there, black hoodie, jeans, canvas shoes, maybe without the laptop. The same character in five versions, but HOW HE REACTS ACROSS THE ENTIRE SITE is different in each.

## The rules for all five
- He is there in EVERY part: end of the header, who I am, work, the seven projects, wins and community, how I work, contact, the last thing before the footer. No screen without him, no part where he only stands about by accident.
- One thing per screen, lots of empty paper, big calm type. Ritvik finds pages crowded very fast. The visitor can read the text before he moves, and he NEVER covers a word, a link or a picture's middle.
- The movement is what is judged. He prepares, moves, settles, then stands still. One action per screen, then stillness and breath. Never a cut, a jump of place, a slide on his feet, or a turn on a plate. If a moment does not look right on film, use a simpler one that does. Only clips that are in the list; no invented contortions.
- He reacts to the VISITOR or the PAGE by the one rule of his version. Within one second of arriving the visitor has seen him do something.
- He is 118 to 150px tall on a phone, 150 to 190 on a laptop, always the same size within one version, and his feet are ON something: a line, the top of a window, the foot of a paragraph, or the floor of empty paper with his own soft shadow.
- The painted skies with a MONITOR (white window, three pale dots, small moving picture) are what Ritvik loves most. All seven projects keep one: `'<div class="aa-win">'+Site.sky('day',1)+'<div class="aa-mon" data-cover="utilpulse-calm"></div></div>'`. The skies: day, white, dawn, gold, dusk, night. Two quiet sets of pictures: `<id>-calm` and `<id>-calm-b`. How it is styled: src/n.js, src/n.css, src/j.js, src/j.css.
- No hard cut from the header: the same paper (#EAF1F8 with its fine grain, already there) from the first pixel to the footer. No bands, no section with a background of its own. Look at index.html#aa2 too, scrolled out of the header into your body.
- Everything works without him: real text, real buttons, keyboard, reduced motion (he holds one good still pose per part).
- 6 to 11 phone screens. No scroll hijack. Sticky is fine. 24px margins or more, 44px touch targets, text 16px or more. The top bar covers 60px on a phone, 78 on a laptop.

## What the page carries
Facts ONLY from src/data.js (read it), invent nothing. Seven projects, each opens its story with one tap (`<button data-story="utilpulse">`): utilpulse, meetingiq, crm, utildraw, devhack, sih, rag. Who he is: Ritvik Vasundh, AI developer in Bengaluru. Works on-site at L&T Finance for Utilitarian Labs. How he works (id="approach"). TWO national hackathon wins (Smart India Hackathon 2024, Smart Agro Hackathon 2023), speaker twice at Microsoft Season of AI, organising host of three international IEEE conferences (about 900 people). DevHack is co-founded, UtilPulse built by two, MeetingIQ and UtilDraw by himself. Contact: one line and the mail link (address in data.js); the footer below has LinkedIn, GitHub and the resumes.
First person, plain, dry, human, short. No em dashes, no buzzwords, no "not X, but Y", no lists of three for effect. Do not reuse sentences of the other bodies. Never write Kubernetes, Electron, 4x or the name of any AI tool or its maker, on the page or in files. Numbers made up for a picture say "sample data".
Look: paper #EAF1F8, navy #0B2E63 (var(--navy) or as the other bodies do), soft text var(--soft), blue #1F7FC0, yellow #F2E77E rarely. Instrument Serif for display, Inter Tight for text. See src/base.css for the variables.

## Plugging in
One file src/aa.js and one src/aa.css. `BODIES.aa={n:'Name',d:'One line',html:function(){ return '...'; },init:function(root){ ... return {frame:function(ms,s){},size:function(){},kill:function(){}}; }}`. Classes start with `aa-`, CSS is scoped under `.body-aa`. Three places need an id for the menu: id="work", id="approach", id="contact". frame() is called on every animation frame while something moves or scrolls; size() after a resize; kill() when another body is chosen: call g.kill() and stop every timer. Site.wire(root) brings skies, monitors and stories to life (it runs by itself after init).

## Parts, and the one man who goes from part to part: src/hood.js (shared, only the lead edits it)
A body is made of parts in several files, so that several people can work at the same time. src/aa.js: `Hood.body('aa',{n:'The calm one',d:'One line',h:132,H:168})` and what all parts share. src/aa-1.js, aa-2.js, aa-3.js (and .css): one or more parts each:
    Hood.part('aa',10,{name:'who', id:'work'|'approach'|'contact' (optional),
      html:function(){ return '...'; },                 // sits in <section class="aa-part aa-who" data-part="who">, position relative
      floor:function(k){ return k.box('.aa-line').t; },  // y inside the part where he stands: a number or a function
      from:'left'|'right'|'there', x:function(k){ return k.W()*.7; }, dir:'you',   // how he comes: from a side, or he is already there (at x) when you arrive
      play:async function(g,k){ if(!await g.walk(k.W()*.6)) return; ... },          // what he does. Called when the part gets him, again when you come back (k.n counts). Always `if(!await ...) return;`
      init:function(el,k){ return {frame:function(g,k,ms){},size:function(k){},kill:function(){}}; },   // your own listeners. g is null while he is elsewhere
      out:function(k){} , exit:'left'|'right', z:2 })
    k: el W() one(sel) all(sel) box(sel) -> {l,t,r,b,w,h} inside the part, here() is he in this part, later(ms,function(g,k){}), seen() 0 to 1 how far the part has gone through the screen, n, g
There is only ONE of him: the part whose floor lies best on the screen has him, the others wait. If he is still in sight he first walks out at the side. Put the floors about one screen apart (.8 to 1.2), then he is simply always already where you arrive. Hood.body('aa',{early:.3}) lets him go on as soon as his ground is in the upper 30% of the screen, so that with from:'there' he already stands in the next part when it comes into sight (without it: .2, and he mostly walks in from the side, 1 to 2 seconds). A version that needs something else (one man fixed at the bottom, a second figure as a shadow) may do it in its own aa.js with new Guy(...) and leave `play` out.

## Him: src/guy.js (shared, only the lead edits it)
    var g=new Guy(host,{h:132,x:60,y:300,dir:'right'});   // host: an element with position:relative. x,y = the point UNDER HIS FEET, in px inside host. y is exact: his soles stand on it
    dir: 'you' (looks out of the screen), 'right', 'left', 'back', or degrees (0 you, 90 right, -90 left). 25 to 40 is a nice three quarter view
    options: pose:'idle' (first clip), shadow:false (no soft shadow under him), z:3 (z-index), alpha, flat:[174,190,210] (drawn as one flat colour: a shadow figure)
    await g.walk(x,{style:'walk',speed:1})   turns, walks there, slows down, stops. style: walk stroll jog sprint sneak carry push. speed 1 is natural (walk about 75px a second, jog 400, sprint 600 at h 132): use .8 to 1.5 for walk, .45 to .8 for jog. {y:..} ends higher or lower, {ground:function(x){return y}} follows a slope, {moon:1} walks without turning first (keeps his face), {through:1} does not stop at the end
    g.drive(v)        for scrolling: goes at v px a second (negative = left) until told otherwise, chooses walk, jog or sprint and turns by himself. drive(0) stops him. {hold:true}: his legs go at that speed but he keeps his place, for a man in a strip that stays on the screen (then move g.x slowly yourself). g.undrive()
    await g.face(dir,ms)   turns on the spot with small steps
    await g.play(clip,{rate,fade,from,to,back:true})   a clip. Loops go on until the next order. One shots end in their last pose; {back:true} returns to idle
    g.upper(clip) / g.upper(null)   only from the waist up, over whatever the legs do (walking and phoning, sitting and waving)
    await g.sit({dir:20}) / await g.stand()   sits down on the edge he stands on: his feet were on y, now the SEAT is on y and the legs hang below in front of it. {floor:true} for a chair height seat with the feet on y. {talk:true} talks with his hands
    await g.hop(x,y,{high:50})    a real jump to another place, with crouch and landing
    await g.climb(rise)           up a ledge that is rise px higher (best between .4 and .7 of his height), he faces left or right first
    g.slide(dx,dy,ms)             moves his ground without him doing anything (a floor that sinks, a lift)
    g.look(x,y) / g.look('you') / g.look(null)   his head follows a point of the host, the visitor, or nothing
    g.point(x,y) / g.reach({l:[x,y],r:[x,y]},ms) / g.reach(null)   one hand points there / hands really go to these points (l is HIS left hand) / let go
    await g.wave(1500)            waves, whatever his legs do
    await g.wait(ms)              false when another order came in between. Every promise gives false then: `if(!await g.walk(200)) return;`
    g.scrub(clip,k)               one exact moment of a clip, k 0 to 1, for things that follow the finger
    g.stop() g.place(x,y,dir) g.show(alpha,ms) g.size(h) g.kill()      g.at('Head'|'hand_l'|'hand_r'|'pelvis'|'foot_l') -> [x,y] in the host      g.x g.y g.h g.yaw      Guy.quiet = reduced motion
A new order always replaces the old one softly from wherever he is. Never call place() while he is in sight.
CLIPS, loops: idle, talk (hands), fold (arms folded), no (shakes his head), phone, lantern (holds something up), rail (leans on a rail), sit, sittalk, crouch, sneak, dance, push, carry, air, fly, float, swim, slide, walk, stroll, jog, sprint, wave.
CLIPS, one shots (seconds): yes 2.5 (thumbs up and nod), sitdown 1.3, standup 1, fix 5.2 (kneels down, works, gets up), interact 2 (does something with his hand in front of him), pickup .8, jump 1.3, land 1.3, roll 1.5, getup 1.5 (from lying on his back to standing; from:0,to:.05 = lying), climb .7, throw 1.3 (overhand), plant 2.8 (bends down, sets something on the ground), water 3.8, open 1.4 (lifts a lid), eat 1.3 (hand to mouth), slidein .8 slideout .5 (a slide on the ground), hop hopland, railcall 2.5.
HOW THEY LOOK (pictures: SCRATCH/guy/look2.jpg, c1.jpg, c2.jpg; large at the top, real size below):
- embarrassed, hides his face with one hand: play('railcall',{from:.7,to:1.7}). Tired or thinking, hand at his head: phone. Hands on his knees, out of breath: rail.
- sits on the floor, leaning back on one arm, legs out: slide (loop, best from the side, dir 76 or 40). Lies flat on his back: play('getup',{from:0,to:.05}) from slidein, then play('getup') gets him up. From standing to the floor: slidein, then slide.
- explains with both hands: talk, sittalk. Offers something with an open hand: water (1 to 2). Raises a hand as if to knock or to hold: eat (.4 to .9), interact. Shows a thumb: yes (.8 to 1.6).
- looks closely at something low: crouch, plant (.8 to 1.6). Works on something low: fix (1.2 to 4).
- pushes with both arms, leaning in: push. Carries something heavy against his chest: carry. A big low swing of the arm: throw.
- jumps: hop() (never the clip jump alone). A short happy bounce: dance, one or two rounds.
Legs crossed while floating: float. For a face that is seen, turn him to 25 to 40 degrees, not 76, when he stands still.
There is no clip for clapping, cheering, shrugging or pointing at himself: use reach() for arms (both hands up = g.reach({l:[..],r:[..]}) above his head), keep it simple.

## Working, and the clock
- Work ONLY in SCRATCH/wt/<letter>/portfolio-body, ONLY in src/<letter>.js and src/<letter>.css. Never commit site/index.html or site/dev.html. header/ is locked.
- `export PYTHONDONTWRITEBYTECODE=1; python3 build.py`, then look. Everything that opens a browser goes through SCRATCH/bin/slot and stays under a minute. FILM him, a still proves nothing: `SCRATCH/bin/slot python3 tools/film.py aa SCRATCH/look/aa/walk.jpg y=900 n=16 every=100` (whole screens) or with `crop=guy` (large, around him), `tour=600` for the whole body, `tap=".aa-b"`, `scroll=40`, `page=index.html y=0` for the join with the header. Its clock is moved by hand, so the pictures are exact. Look at them with the Read tool.
- `SCRATCH/bin/sync` in your worktree, with your work committed, brings in the latest figure.
- The clock is real: `date -u` often. Commit early and often, plain short messages, NO co-author or tool lines, no push, no git config. Stop only processes you started.

## Seen by the lead at 21:04, in the first joined versions (these count as serious points for the fixers)
All five: strong start, calm, one thing per screen. Keep that. Faults:
- He must be AT WORK within a second of arriving. Do not let him wait .5 s, look, wait again: cut waits by a third. Walking in from a side: speed 1.5.
- He never stands or walks over words, not even at the edge of the screen on his way out. If the way out crosses text, give the part exit:'left' or 'right' to the free side.
- aa: new in aa.js: a piece that has been in sight for .75 s lands by itself when he is not there, so no place stays empty. early:.3 is on: he is now mostly already there. UtilDraw: on his way in or out he crosses the text at the left edge. "2 national hackathons won": he walks through the big 2, let him come from the free side.
- ab: he stands on the top edge of the windows, good. The window is a full width band with square corners: give it the page margin (16px) and round corners like the other versions, he stands on its top edge.
- ac: the shadow is the best thing here. Nobody may miss the first split: after it, 1.5 s in which nothing else moves. The mail link is too small and too far right: large serif like the other versions, left column.
- ad: UNDER HIM a thin white frame of the monitor shines through the paper of the strip (projects, when a window passes behind him). The strip must hide everything: find out why (z-index of the monitor or its border) and fix it. When he rests he should do something in every part, not only idle.
- ae: very good. The first answer plays by itself; make sure that the underline is seen as something to tap (a very light yellow ground that breathes once when he looks at it).

## 21:14, from the lead: he is no longer late (shared, already in your folder)
The director (hood.js) now sends him on earlier. When the next ground is still below the screen he simply stands there, whatever `from` says (k.there is true), and `play` starts when his feet come into sight. When the visitor has jumped and the ground is already in sight he jogs in, in about a second. So: do not fix lateness by yourself, take out waits of more than 300 ms at the start of a play, and film again. A first `g.walk(k.startX)` does nothing when he is already there: turn him with g.face where you need it.

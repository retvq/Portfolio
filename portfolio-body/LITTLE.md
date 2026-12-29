# Brief: a very plain page, and one tiny drawn man

SCRATCH is any folder outside the repo for pictures and worktrees. `slot` there lets at most four browsers run at once.

## What Ritvik asked for
He looked at the ten calmer bodies (f to o) and none of them felt unique to him. He wants something astounding, or "something which is subtle, common, but really stands out". Of the sites he was shown he picked number one, Benji Taylor's (benji.org), and said: go all out on it and make everything you can around it.
That page is a plain, calm list of jobs and projects: small type, grey and black, wide margins, nothing else. On the thin line under the name lives a tiny line-drawn man. He climbs up, sits there, swings his legs. That one small thing is what everybody remembers. Pictures of it: SCRATCH/ref/phone-7.jpg, SCRATCH/ref/zoom.jpg.
We take the IDEA (a very plain page plus one small living figure) and nothing else: not Benji's drawing, not his code, not his layout.

Ritvik looks at everything on his PHONE. He finds pages crowded very fast. He also saw a hard cut between the header and the body in the last ten.

## The rule
A page so plain that a stranger would call it empty, set in beautiful type, and ONE small figure who does ONE thing nobody has seen before. The figure is the joke, the guide and the signature. Everything else keeps still and quiet for him.
- One idea per body, carried from the first screen to the last. If something on the page is not needed for it, it goes.
- One thing per screen: a name, a sentence of up to about 14 words, at most one window, one small link. Big margins (24px or more on a phone). Never two texts competing. Never a screen that is totally empty either: the little man is allowed to be the only thing on it.
- He is SMALL: about 56 to 84px tall on a phone, about 72 to 110 on a laptop. Small is the charm. He must really touch what he stands on, sits on, holds or pushes: feet on the line to the pixel, hands on the thing. A figure that floats or slides is worse than none.
- He moves like a person: he prepares, he moves, he settles. He turns round before he walks back. He looks at what matters. When nothing happens he sits, breathes, swings his legs, looks about. Never frantic, never all the time.
- What he does comes from what the visitor does: scrolling, tapping, waiting. Within one second of arriving, the visitor must have seen him do something.
- No speech bubbles, no emoji, no sound, no confetti, no doodle look. Dry humour in few words.
- Everything works without him too: real text, real buttons, keyboard, reduced motion (then he simply sits or stands there, in a good pose, and all content is visible).

## No hard cut
The header ends in torn paper, mist and hanging ivy, then "I'm an AI developer in Bengaluru..." and a "See the work" button, all on pale paper (#EAF1F8 with a fine grain). The body stays on that very same paper, from its first pixel to the footer. No section with a background of its own, no full-width sky, no coloured band. Skies live inside windows and frames. Whatever is not paper comes in slowly. Look at index.html#x2 (the real page), scrolled from the header into your body, not only at dev.html.

## The ten
| Body | Name | The one thing |
| --- | --- | --- |
| p | Hold that open | A plain list with thin lines. Tap a line and he holds it open for you |
| r | Read with me | One paragraph. He walks along its lines and the words turn to ink under his feet |
| s | Send me | Tap where you want him. He goes there, gets it running, and it keeps running after he has left |
| t | Out for a walk | One single line runs down the whole page. He walks it as you scroll |
| u | Put me down | Pick him up with your finger and set him down where he is needed |
| v | Down with you | He comes down a rope beside you and stops where you stop |
| w | Wet paint | Blank windows. He paints the skies in as you scroll |
| x | In the letters | A few very big words, and he lives in them |
| y | The Monday after | One week, one small scene a day, on one line |
| z | Next, please | One stage, one line. He carries the work in, one window at a time |
They must not look alike, and no two may share a sentence.

## The little man: src/man.js, shared, not yours to edit
He is a new drawing of Ritvik: tousled dark hair, light hoodie, dark trousers, and a small yellow visitor card on a lanyard that swings when he moves, because he is always at somebody else's office. He has joints, so he can take any pose.

    var m=Man.mount(host,{x:0,y:0,size:72,dir:1,pose:'stand'});   // host: an element with a position. Appends one small <svg>, aria-hidden
    // x,y  = the point he is attached to, in px inside host: under his feet, under his seat, or where his hands hold on, whichever his pose says
    m.place(x,y,ms)          moves that point, at once or gliding for ms
    m.pose(name or object,ms) blends into a still pose (ms 0 = at once). Returns a promise
    m.play(name,{ms,loop})    plays a clip. One-shots return a promise, loops run until the next order
    m.walk(x,{speed})         turns round if he must and walks to x along his line, stops, stands. Promise. m.run(x) the same, faster
    m.stride(px)              for scrolling: puts him into the walk at that distance. Move him by the same px and his feet do not slip. Negative = the other way round, he turns by himself
    m.scrub(name,k)           for scrolling: puts him at k (0 to 1) of a clip. No clock
    m.face(1 or -1)           looks right or left, with a real turn
    m.look(x,y) / m.look(null) turns his head to a point in host / lets it go
    m.reach({near:[x,y],far:[x,y]}) / m.reach(null)   his hands go to these points (px, host) whatever the rest does / let go
    m.prop('laptop'|'tea'|'roller'|'bag'|'paper'|'pen'|'phone'|null)   something in his near hand
    m.hand()                  [x,y] of his near hand in host, to hang things on. m.hand(true) the far one
    m.tip()                   [x,y] of the paint roller in his hand. m.point('head'|'hip'|'shoulder'|'foot'|'foot2') the same for his body
    m.wait(ms)                a promise that waits; false when he was killed meanwhile
    m.size, m.resize(px)
    m.alive(true or false)    small life while he waits (on by default): breath, blink, a glance, swinging legs
    m.at                      {x,y,dir,pose}
    m.kill()                  call it in your kill()

Still poses: stand, sit (on an edge, legs hanging), sitback (leaning on his hands), sitfloor, crouch, hang (both hands), hang1 (one hand), hold (arms up, a line on his hands), carry (arms up, a load), push, pull, point, pointup, pointdown, wave, lean (against something, ankles crossed), type (sitting, laptop on his knees), sip, sleep (sitting, head down), lie (on his back), read, cheer, shrug, think, peek (only head and hands above a line), climb, paint, tiptoe, slide.
Clips, loops: idle, swing (sits and swings his legs), walk, run, climbing (rope or ladder), painting, typing, waving, snoring, pulling, pushing, dangling, trembling (hold, getting heavy).
Clips, one-shots: climbon (hangs under a line, pulls himself up, sits down on it), sitdown, standup, jump, land, hop, nod, kick, dust (dusts off his hands), stretch.
A pose of your own is an object. Degrees, for a man who looks right: 0 hangs straight down, + goes forward, 180 is straight up.
    {on:'feet'|'seat'|'hands', lean:10, head:0, arm:[upper,elbow], arm2:[upper,elbow], leg:[thigh,knee,foot], leg2:[thigh,knee,foot]}
    arm and leg are the near ones, arm2 and leg2 the far ones. elbow + bends the forearm forward/up, knee + bends the heel back.
On 'feet' he always stands on y exactly, whatever his legs do. Colours: ink navy, paper, one yellow. He is drawn to be seen at 56 to 110px.
If something in him looks wrong, say so in your report; the artist of the figure is working on him while you work on your page. Run SCRATCH/bin/sync now and then to get the latest him.

## What the page carries, lightly
All seven projects, each opens its story with one tap (`<button data-story="utilpulse">`): utilpulse, meetingiq, crm, utildraw, devhack, sih, rag. Then, short: where he works now (on-site at L&T Finance, for Utilitarian Labs), ONE thought about how he works (id="approach"), two national hackathon wins (Smart India Hackathon 2024, Smart Agro Hackathon 2023), speaker twice at Microsoft Season of AI, organising host of three international IEEE conferences (about 900 people). The footer below has the mail button, LinkedIn, GitHub and both resumes, so no contact section: end on something quiet that hands over to it.
He loves one thing from before: a project on a MONITOR (white window, three pale dots) inside a PAINTED SKY with its small moving picture. Keep a few of these where your idea has room: `'<div class="x-win" ...>'+Site.sky('day',1)+'<div class="..." data-cover="utilpulse-calm"></div></div>'`. See src/n.js, src/j.js and src/h.js for how it is done. Two quiet sets of pictures exist: `<id>-calm` and `<id>-calm-b`. The skies: day, white, dawn, gold, dusk, night.

## Facts, words, look, plugging in
The parts "Facts and words", "Look" and "Plugging in" of CALM.md hold, word for word. In short: facts only from src/data.js, invent nothing; first person, plain, dry, human; no em dashes, no buzzwords, no "not X, but Y", no three-part lists for effect; made-up numbers in a window say "sample data"; TWO national wins; never write Kubernetes, Electron, 4x or the name of any AI coding tool or model vendor, on the page or in files. Page #EAF1F8, navy #0B2E63, blue #1F7FC0, yellow #F2E77E as a rare accent. Instrument Serif for display, Hurricane (class "sc") rarely, Inter Tight for text (16px or more on a phone). No people, flowers, animals or meadow from the header.
Length: 3 to 8 phone screens. No scroll hijack, no scroll-snap; sticky is fine. 44px touch targets. The top bar covers 60px on a phone, 78 on a laptop.

## Working, and the clock
- Work ONLY in SCRATCH/wt/<letter>/portfolio-body, ONLY in src/<letter>.js and src/<letter>.css (new pictures, if you must: site/sc/<letter>-*). Never commit site/index.html or site/dev.html. header/ is locked.
- `export PYTHONDONTWRITEBYTECODE=1`, `python3 build.py`, then look. Everything that opens a browser goes through SCRATCH/bin/slot, under a minute each: `SCRATCH/bin/slot python3 tools/tour.py "dev.html#p2" 390 844 1 SCRATCH/look/p/a .5 700` gives the whole body in half-screen steps. `tools/shot.py` has serve(), launch(), opened(), picture(), tile() for your own small scripts; for a movement take 6 to 10 frames in a row and look at them side by side. LOOK at the pictures with the Read tool.
- Time is very short and the clock is real: run `date -u` often. A working version is committed by 19:53 UTC, your finished one by 20:01 UTC. A small idea finished perfectly beats a large one half done. Commit early, commit often, plain short messages, NO co-author or tool lines, no push, no git config.
- Stop only processes you started.

## Notes of the art director, 19:51, after a first look at all ten (reviewers: check these too; whoever fixes: these count like serious points)
All ten are on the right way. The standard now: every contact exact, him always there, nothing extra.
- All: get the newest little man (SCRATCH/bin/sync): real head, better climb, no jumps between poses. If he is taller or his hands sit a little differently, correct your own numbers. The screen that hands over to the footer keeps him in sight, in a good last pose.
- All, scrolling on: he must never be left behind. On every stop of the page he, or something he has set going, is on the screen within about a second. The strip behind the top bar (60px on a phone, 78 on a laptop) does not count as seen: he never stands with his head behind it.
- p: very good. He may not cover the name or the small word of a row while he waits there: he waits on the free middle of the line.
- r: beautiful. The window with the word "working" stands right next to the word "working" in the text: take the picture from the other set, or other words.
- s: on a quick scroll the screens from MeetingIQ on are pale and empty of him. He has to come along (see above) and wake places up on the way; pale names still need 4.5:1 contrast to be read.
- t: the best line of all ten. The zigzag gap after Smart India is not clear as a thing: make it a real gap he hops, or a plain slope. The line never runs through words.
- u: on the second to fourth stop he hangs half behind the top bar, on the fifth and sixth he is gone. When his line leaves the screen he drops to the next one below, or climbs up, and stands in clear sight. The teaching gesture (he lifts his arms) is right.
- v: the rope runs across the pictures of the windows. Either the windows end left of the rope, or the rope goes behind them and he gets off onto their upper edge. Never the rope over a picture or a word.
- w: gorgeous. While the plank travels past the name and the sentence its two ropes run through the text: let the ropes run outside the text, or fade them where words are.
- x: the missing letter is the joke of the page. Nothing else may be louder.
- y: wonderful scenes. The last screen must be the largest moment: ALL seven small scenes on one long line, all still running, and him with his feet up in the middle. If they do not fit side by side on a phone, let the line wrap into three quiet floors, or show them tiny.
- z: the carrying is the show: knees, back, a short pause before he lifts, the window swinging after his steps. On a phone he stands at the right edge beside the window: give him 60px of floor there.

## The figure as it is now, 19:59 (after its three specialists)
- New poses: `balance` (one leg, arms out), `bow`. New one-shots: `turnlook`, `wipe` (his brow), `pickup`, `putdown`, `bow`. New loops: `sneaking`, `balancing`, `dangling`, `carrying`, `pushing`, `pulling`. Everything that was there is still there under the same name.
- One-shots now last (ms): climbon 2400, sitdown and standup 900, jump 860, land 700, hop 500, nod 700, kick 760 (strikes at about 330), dust 1250, stretch 2000. Wait for the promise, no fixed timers.
- A newer order answers the old promise with `false`. A repeated order does not restart. After `kill()` every order answers `false`.
- `walk()` takes whole steps and arrives on the exact spot. The standing foot is held on the ground in `walk`, `stride` and `scrub('walk')`. Its default speed is brisk; about 0.7 x size a second is a stroll.
- One round of `climbing` moves him 0.5 x his size: use that number on a rope or a ladder, or his hands slip.
- `roll()` and `gait()` existed twice for ten minutes (two hands in one file). Mended at 19:58: run SCRATCH/bin/sync once more if you took the figure between 19:52 and 19:58.

## Second look, on the real page with the header, 20:01
- No hard cut anywhere any more: header and body are one sheet. Keep it.
- t: the line that starts at the header's own button is the best entrance of all ten.
- v: on a phone the rope starts beside the header's paragraph and nearly touches the word "Bengaluru", and it crosses the yellow arrow of the header's question field. Let it start (fade in) below the header's button, and give it `pointer-events:none` everywhere.
- s: the count in the headline ("One is on.") is a lovely idea. Keep it honest at every number.

## Third look, 20:11 (for whoever fixes p and z)
- p: the best answer to the wish so far: plain, and nobody has seen it before. One thing is missing. Who only scrolls and never taps does not learn that a painted sky with a running picture hangs under every line. ONCE, when he has sat on the first line for about 5 seconds, nobody has touched anything and the page stands still: he gets down to the UtilPulse line, lifts it to his chest (about 40px, his own `lift` with a small g and a narrow strip of the sky under it), looks at you, lets it down again and sits. Any touch, key or scroll stops it at once. Never a second time, never without motion. If there is no time to do this cleanly, leave it out.
- z: after the stage he is gone for four screens. He belongs on the list ("Or ask for one by name."): let him come along and stand or sit on the thin line there, and again at the last sentences.

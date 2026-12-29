# The little man: where it stands

Made on 29 Dec 2026 in one hour, after Ritvik picked the idea of a very plain page with one tiny drawn man. Brief and API of the figure: `LITTLE.md`. The figure: `src/man.js`, shared by all ten, bodies p to z (without q). Bodies a to o and both footers are unchanged. Nothing here is on the live site or in the preview that `body-variants` feeds.

`site/index.html` on this branch opens on the first of the ten and has all twenty-five bodies in its switcher.

**Which one to pick: `p`, Hold that open.** It is the closest to the wish: a plain list, nothing else, and one small thing nobody expects. Second `w`, Wet paint, because the painted skies are the heart of it. Third `t`, Out for a walk, for its start: the line comes out of the header's own button.

**Open for all ten.** Nothing was tried on a real phone. One review each, not three clean ones in a row. Checked together at 390x844 on the real page with the header: no script errors, nothing wider than the screen, the man is there on each. Four small faults that the fixers found after their time was up (two in `s`, one in `u`, one in `x`) were mended last and looked at once. Laptop sizes were only looked at one by one while building. In the engine of Safari only `p` was run from top to bottom. The skies of the footer crash that engine on the test computer because of its graphics driver, with old pages too, so that says nothing about a phone.
| | Name | In one line | Stage |
| --- | --- | --- | --- |
| `p` | Hold that open | A plain list. Tap a line and he holds it open for you. | Built, then checked by the lead alone (phone sizes, Chrome and the engine of Safari): nothing serious found. No fresh reviewer. |
| `r` | Read with me | One paragraph. The words turn to ink under his feet. | Built, looked at by a fresh reviewer (6 serious points), then fixed. Nobody new has looked at the fixes. |
| `s` | Send me | Tap where you want him. He gets it running, and it keeps running when he has gone. | Built, looked at by a fresh reviewer (5 serious points), then fixed, and one script error mended after that. Nobody new has looked at the fixes. |
| `t` | Out for a walk | One line down the whole page. He walks it as you scroll. | Built, looked at by a fresh reviewer (6 serious points), then fixed. Nobody new has looked at the fixes. |
| `u` | Put me down | Pick him up with your finger and set him down where he is needed. | Built, looked at by a fresh reviewer (5 serious points), then fixed. Nobody new has looked at the fixes. |
| `v` | Down with you | He comes down a rope beside you, and swings when you are fast. | Built, looked at by a fresh reviewer (3 serious points), then fixed. Nobody new has looked at the fixes. |
| `w` | Wet paint | Blank windows. He paints the skies in as you scroll. | Built, looked at by a fresh reviewer (5 serious points), then fixed. Nobody new has looked at the fixes. |
| `x` | In the letters | A few very big words, and he lives in them. | Built, looked at by a fresh reviewer (5 serious points), then fixed. Nobody new has looked at the fixes. |
| `y` | The Monday after | One week in small scenes on one line. | Built, looked at by a fresh reviewer (5 serious points), then fixed. Nobody new has looked at the fixes. |
| `z` | Next, please | He carries the work in, one window at a time. | Built, looked at by a fresh reviewer (5 serious points), then fixed. Nobody new has looked at the fixes. |


## `p` Hold that open

Still open: seen by nobody but its maker and the lead. The invitation (he lifts the first line once if nobody taps) was added last and tried on phone sizes only.

## `r` Read with me

The review found, before the fixes:

- He is gone when you stop between two lines. At 390x844 I stopped at 66 places: at 3 he was completely off the page and still gone after 1.9 s, and at 2 more only a ...
- The payoff is almost impossible to see. He reaches the last word only at the very last pixel of the sticky stage.
- 'You scroll, I walk', but he runs. His path is about 14,500px over 5,676px of scroll, so he goes about 2.5 times as fast as the finger, and he switches to running at ...
- The last picture, the one that stays, spoils the last word. He sits down on 'things' with navy trousers hanging over the navy 's', so it reads 'thing' plus a dark smudge ...
- The art director's point is not really solved. The window still says 'working' in the same serif, right beside the word 'workday', so it reads 'working workday'.
- The middle reads like a CV with full stops: name, what it does, next name, what it does, in short sentences of one rhythm (UtilPulse, MeetingIQ, UtilDraw, Multi-modal ...

Still open, says the one who fixed it: Still weak He still runs at an ordinary scroll. The text only lost 10 words, and I gave a screen of scroll to the ending. By my count of the lines he goes about 2.7 times as fast as the finger, a little more than before. Only a text of about 90 words would let him walk. On a quick swipe, words turn to ink without him. When he skips lines to catch up, the lines in between are inked at once. That is the price for him never being lost. Unread words are still faint: about 2.0:1 for words and 2.6:1 for names, worked out by hand. The review suggested about 2.3:1 for the words. Some lines are short.

## `s` Send me

The review found, before the fixes:

- Nothing ever comes on. Seven half-screen stops of about a second each on the real page: 0 of 8 places lit, and the last line reads "Eight places are still off." The same ...
- He is left behind or hidden by the top bar. In the tour he is missing on three of seven stops, and on two more only his legs show under the bar.
- He forgets orders. I tapped UtilDraw, UtilPulse and MeetingIQ within about a second. After 8 seconds only MeetingIQ was on (00100000).
- Too pale to read well: 2.68:1 on the paper, where the art director's note asks for 4.5:1. For someone who scrolls, these names are the whole page.
- "Smart Agro Hackathon 2023 was my first." reads as the first hackathon he went to.

Still open: its fixer was stopped before the report. Every one of the five points has a commit, but nobody has looked again.

## `t` Out for a walk

The review found, before the fixes:

- He collapses into a flat, almost invisible sliver when he turns round, and he does it while already falling down the slide or in mid-air over the gap.
- He does not stay in the middle of the screen. On a 844px high phone his centre wanders from about 164px to 630px, and at the far end of a floor he is right up under the ...
- The ending is washed away. He is still walking up the last curl when the footer's blue blur already covers him and the words, so his last pose is seen soft or not at ...
- The gap after Smart India is still the zigzag the art director asked to have changed.
- At the foot of the slides his feet go through the floor. He arrives still leaning back in the sliding pose with his shoes about 5px below the line, then pops up to ...
- The MeetingIQ drawing does not read as a table with sheets. The three upright papers look like the big letters E F E standing on a box.

Still open, says the one who fixed it: Not checked tools/check.py was not run: less than two minutes were left. Reduced motion, keyboard and opening the stories were not tested after these changes. I did not film him getting up after a slide, the hop over the new gap, or his last seat beside the new curl. I only have stills of the gap, and one still where he is just sitting down at the end. The end of the laptop version, 768x1024, 1366x650, Safari and any real phone were not looked at. Smoothness on a phone is not measured.

## `u` Put me down

The review found, before the fixes:

- Held by a finger, he does not hang from anything. With the finger at y 435 his whole figure sat above it (picture box 282 to 426), feet at the fingertip, because the ...
- Let go in the middle or lower part of the screen and he falls out of the picture. The page only follows once he has landed.
- Whoever only scrolls misses projects. Scrolling in half screens on the real page he skipped Multi-modal RAG, and at 360 he skipped MeetingIQ.
- Sent down the list by a tap, he always ends on the last few pixels at the right end of the line and stays there, six times out of six.
- On small phones the last row of the list breaks the margin: 'host, about 900 people' ends at 361px.

Still open, says the one who fixed it: Unfinished The head fault described in the summary, until the patch is in. With reduced motion the headline still says "Pick me up", although he cannot be picked up there, and he is only on the first screen. Flung over the side, he is still away for a moment while nothing else moves. The bare paper between "See the work" and the headline is as it was. Weak A tapped name takes a while: about 5 s for a line above and up to about 9 s for one far below, measured on a busy machine. He starts running at once, but the project only starts after the climb, the walk and the kick.

## `v` Down with you

The review found, before the fixes:

- Getting off the rope onto a window is a glide through the air.
- The rope still runs across the painted pictures as soon as it moves. The windows now end 12px left of the rope, which is enough only while it hangs still.
- The rope still hangs beside the header's paragraph and nearly touches the word "Bengaluru.", about 12px away.

Still open, says the one who fixed it: - If the page jumps a long way at once (End key, a link within the page) while he is resting, he stays resting at the end and does not climb down or let go until the next scroll. I wrote a one-line fix, but its film did not finish before the deadline, so I took it out. It is saved, untested, in On the way to a window the rope is in front of the picture for about a second. That is on purpose: hidden behind it, his raised hand held nothing. Read strictly, it goes against the note "never the rope over a picture". Getting back from the window to the rope is still the old short glide of 0.3 seconds.

## `w` Wet paint

The review found, before the fixes:

- The project pictures are practically never seen. The sky is finished only about 50px of scroll before the window lets go, and then the picture still waits .6s and fades ...
- He does not walk, he sprints. Five lanes per window make about 1950px of walking for 374px of scroll, so he goes about 5px sideways for every pixel you scroll.
- The ropes run straight through names and sentences. The left rope crosses the M of MeetingIQ, 'takes' and 'of the', then 'Real estate CRM', then 'Two national wins so ...
- He is left behind. On 'Already dry.' there is no man at all for as long as you stay, only three small skies and a lot of pale paper.
- His hands are not on the handle when he starts. After every rest the roller drives off by itself with the grip floating in front of his fists while he already runs and ...

Still open, says the one who fixed it: - Nobody has seen it in WebKit. The paint is a plain 2D canvas without CSS masks, but it still needs one look on a real iPhone. Smoothness on a real phone is also unmeasured. tools/check.py has not finished on the final commit. I did not run calm.py or ui.py again. By my own numbers, about 150 px of scroll a second is now walking pace in windows two to four and borderline in the first. I did not measure it. On a quick swipe he still runs. On a laptop he runs more, because the strokes are about 980 px wide.

## `x` In the letters

The review found, before the fixes:

- The final letter pose looks wrong, and it is the picture people will remember.
- While he catches his breath his head leans over the a. His navy hair and the navy drop of the a run together, so for more than a second he seems to have a big dark beard ...
- The one thing is easy to miss. With the whole of "Ind a" already on screen (its foot at 83% of the height) nothing starts, so it looks like a typo.
- On DevHack he does not sit on the crossbar of the H. There is a gap of about 2 px of paper between his seat and the bar, so he floats.
- He is missing between the words. On about a fifth of all scroll positions there is no man below the top bar, and those are the screens with only a loose sentence.

Still open, says the one who fixed it: One bug found after the deadline, not fixed On a laptop his eyes go the wrong way sideways when the mouse moves. He comes in from the right, so his drawing is mirrored. Up and down is right, the phone is right, and a later visit to the word is right. The fix is in eyes() in src/x.js: replace `x/260` with `x/260*S.m.at.dir`. I did not commit it because it was past 20:17. Not checked after these changes index.html#x2, the real page with the header. Firefox. Safari has never been seen at all. 360 px, a tablet, turning the phone, and a real phone.

## `y` The Monday after

The review found, before the fixes:

- The ONE thing arrives too late. For 1.5 s nothing moves, then the view widens for 3.6 s, and 'Nothing to report.' only starts to fade in at 5.4 s.
- On a phone the biggest moment is the smallest picture. He shrinks from 76 to 64 px and the props to about a third or a half (the podium is 21 px wide, the tent 46).
- Tuesday says something the facts do not: 'So I sat down with a clock.' src/data.js says the first complaint was that time was counted wrong, and the fix was that only ...
- He is left behind twice, the second time at the very end. The screen with 'I stay on a project until its Mondays are boring.' has no figure and nothing he set going.
- 'Everything still running by itself' cannot be seen on a phone. MeetingIQ is an empty table for part of every loop, and its page is a blank square of about 5 px.

Still open, says the one who fixed it: NOT CHECKED tools/check.py was not run on this version, because less than two minutes were left. Run it first. index.html#y2, the join with the real header, was not looked at after these changes. Tablets, 320 px phones and phones held sideways were not looked at with the three floors. By calculation he shrinks to about 39 px on a sideways phone. Saturday's jump onto the podium: my frames stop just before take-off. I saw him standing on the podium only partly behind the top bar. Monday, Tuesday and Wednesday were not looked at again, including how Tuesday's new sentence breaks. Safari was not tried.

## `z` Next, please

The review found, before the fixes:

- After the very first tap on Next he disappears for almost three seconds.
- Below the stage there is no little man at all for more than two phone screens: the list of names, 'I ask where it goes before I pick it up', and the three fact lines.
- The name and the sentence change long before the window does. For almost three seconds 'UtilPulse.
- The last project is not under his arm. The window hangs in the air behind his back, about twice as wide as he is tall.
- In two entrances his own arm lies across his face. On the rope (Real estate CRM) the elbow sits in front of his forehead and the sleeve covers his eyes, so he seems to ...

Still open, says the one who fixed it: Serious points still open, biggest first 1. No little man below the stage. He is missing beside the list of names, "I ask where it goes before I pick it up" and the three sentences. The art director asked for this too. I ran out of time. 2. RAG is still not under his arm. He walks in front of the window, and his head covers the magnifying glass for about two seconds. My plan was to let him carry it on one raised hand, like a waiter. 3. UtilDraw, on his back. Both arms still go straight back past his face, and his sleeve covers it. I enlarged the pictures and the fault is clearly there.

## The figure

His arms are a little short for his head: when he holds something up, the hands end on top of his hair. The laptop on his knees is hard to read at this size. Both are in `src/man.js` (`UP`, `FORE`, `PROP`).

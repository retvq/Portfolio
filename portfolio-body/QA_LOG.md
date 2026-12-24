# Review log

One fresh reviewer per round. They get the pages, the pictures and the briefs, not the builders' reasons. They report and do not edit. "Serious" means a visitor or Ritvik would notice it and think less of the page. A piece is finished after three rounds in a row with nothing serious.

## Score

Rounds in a row with nothing serious. Three means finished.

| Piece | Round 1 | Round 2 | Round 3 | Round 4 | Round 5 | Round 6 | Round 7 | Round 8 | Round 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a Painted skies | 0 | 1 | 2 | **3, finished** | 0, open again | 0 | 1 | 2 | **3, finished** |
| b One Monday | 0 | 1 | 0 | 1 | 0 | 1 | 2 | **3, finished** | clean again |
| c The Monday Paper | 1 | 2 | **3, finished** | clean again |  |  |  |  |  |
| d Go on, break it | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 2 | **3, finished** |
| e The quiet list | 0 | 1 | 2 | **3, finished** |  |  |  |  |  |
| Footer 1, petals | 1 | 2 | **3, finished** | clean again |  |  |  |  |  |
| Footer 2, vignette | 1 | 2 | **3, finished** | clean again |  |  |  |  |  |
| Shared: covers, menu, switcher, stories | 0 | 1 | 2 | **3, finished** | 0, open again | 1 | 2 | **3, finished** |  |

## Round 1 (24 Dec, 04:14 to 04:51 IST)

Looked at: all five bodies and both footers at 1440x900 and 360x682, plus 320x568, 667x375, 844x390, 768x1024 and 1920x1000 for some; Chromium, Firefox and WebKit; reduced motion; a slowed-down phone; all seven stories; menu, switcher and links; every sentence against its source. Every fault listed in `START-HERE.md` was checked one by one: all fixed, the newspaper's columns nearly.

Serious:

| Piece | Found |
| --- | --- |
| a | On a phone held sideways the text of the Multi-modal RAG painting is cream on a pale sky and cannot be read |
| b | On a phone held sideways the clock in the bar is printed over the menu words |
| e | On a phone nobody sees a project playing on its monitor until they tap a row |
| Shared | The switcher lands bodies c and e with their first line under the bar |
| Shared | On a phone held sideways the lines inside the monitors of body a overlap |
| Shared | In WebKit a monitor can arrive as an empty white window for a moment |

Minor, 23 in all. The main ones: the week marker in b can cover the email button, b is the heaviest body on a weak phone, small holes in the outer columns of c, the damage report in d says two opposite things when all four wires are out, the petals leave the name little air on a small phone, the words in footer 2 come into focus from left to right.

Fixed after this round: all of the serious ones and all the minor ones we agreed with. `tools/check.py` now also looks at phones on their side and at text lying on text inside the monitors.

## Round 2 (24 Dec, 05:51 to 06:21 IST)

Looked at: every body filmed at reading pace on a phone, real finger swipes, the real page with the header, every model in d by touch and by mouse, all seven rows of e, all seven stories upright and sideways, small and large screens, reduced motion for a, b and d, a slowed-down phone, every sentence and number again. No script errors, no false claims, no text repeated between bodies.

Serious:

| Piece | Found |
| --- | --- |
| d | The damage report at the end is an empty window. The fix for the white windows in WebKit did this: it gave every monitor a fixed frame, and this one takes its height from what is in it |

Minor, 5 in all: the clock in b could stand still between two minutes with a doubled digit; the words in b speak of flat 1402 while the monitor often shows 1103; "wiggle the mouse" in d on a phone; two links in d promise a breakage their story does not tell; the switcher can lie on the resume links of footer 2.

Fixed after this round: all six. Found on the way and fixed: in footer 2 on a laptop the switcher's list opened partly above the screen. `tools/check.py` now fails when a monitor has no room for its picture, and `tools/ui.py` checks that the whole list is on the screen.

## Round 3 (24 Dec, 06:45 to 07:24 IST)

Looked at: every cover for one whole loop next to the approved first version, whole bodies in WebKit and Firefox, the keyboard through all five bodies, reduced motion in c and e, thirteen window sizes, 14 states of the damage report, every story button by mouse and touch, the clock in b, the real page with the header, every sentence against its source. No script errors, no false claims.

Serious:

| Piece | Found |
| --- | --- |
| b | On common laptop sizes the DevHack button "How it got here" cannot be clicked: the glow around the next monitor lies over it |

Minor, 8 in all: headlines in b dimmed by the shadow of the monitor above; words in b half faded when you stop in between; the UtilPulse monitor in b shows half a day although the clock says 9:00; in d some controls sit behind the top bar when you walk with the tab key, one link stays invisible for a tab step, and the wire touches a small arrow on a phone; "touch one" in e also on a laptop; one pale flash of footer 1 on a slow device; one tight line in the Smart India Hackathon cover in narrow windows.

Fixed after this round: all of them but one. The half day in the UtilPulse monitor stays: it is sample data, and an empty day would show nothing of what the product does. `tools/check.py` now presses every button and link of a body at five sizes and fails when something lies over it.

## Round 4 (24 Dec, 07:40 to 08:06 IST)

Looked at: b by wheel, keyboard and finger at six sizes with stops in odd places; every model of d played by mouse and by touch, on the test page and on the real page with the header; all seven stories opened and closed; menu and switcher in both footers; a phone turned on its side and back in the middle of all five bodies; a laptop window made smaller and larger; reduced motion; a slowed-down phone; all text against both resumes. No script errors, no false claims.

Serious:

| Piece | Found |
| --- | --- |
| d | On the real page the models had no voice: the messages, the answers of the document and the highlights were invisible. The header has style rules for two class names that d also used. The test page has no header, so nothing showed it |
| d | In laptop windows less than about 800px high the UtilPulse model was too tall: its label slid under the title bar, "seconds" ran into the keys |

Minor, 4 in all: between 4:45 and 8:30 pm in b the clock could stay half faded; turning a phone and back lost the place by up to 3,000px; the chart in d was flat in low windows; one line in a hinted at a story and did not tell it.

Fixed after this round: all six. To be sure about the first one, all elements of the five bodies and both footers were compared on the real page and on the test page, on phone and laptop, with the models of d in use: the header changes nothing in them any more. `tools/check.py` now fails when a class name is also used by the header.

## Round 5 (24 Dec, 08:35 to 09:07 IST)

Only b, d and the shared parts, all on the real page with the header. Looked at: every model of d by mouse and touch at six sizes and more window heights; b at 24 random stops at three sizes and every 40px on its first part; every button of b; all seven stories from b and d; menu, switcher, both footers; turning a phone in all five bodies; reduced motion; a slowed-down phone; the words of b, d, the shell and the stories against the sources. No false claims, no script errors.

Serious:

| Piece | Found |
| --- | --- |
| Shared | A story opened at the place where the last one was closed, often near its end |
| b | Closing a story with Escape moved the page by 50 to 700px |
| d | In low laptop windows (650 to 730px) the last plug of MeetingIQ lay on the message line |
| d | In the same windows the total in the CRM price list was cut off |
| d | After "Pile on 100 more" the small map covered the last block in laptop windows up to 768px high |

Minor, 8 in all: a pale clock in b around 5:30 pm, small words half faded in three places, the time pill of b on text on a small phone held sideways, the CRM words and picture of b name two flats, keyboard focus in UtilDraw, no mark for the keyboard in the top bar, four invisible stops for the Tab key.

Found while fixing, not by a review: in body a the button lay on "1,500+" in low laptop windows (1280x650 to 1366x720). So a is open again as well. And "freelance" was missing in the footers although the approved header says it.

Fixed after this round: everything above, except that the small "am" beside the clock in b stays pale for a moment at 8:10 am.

- d: monitors no longer get smaller than 470px, and everything inside follows their height too. New tool `tools/models.py` opens every model in each of its 118 states at 61 window sizes: 0 of 7,198 states have anything covered or cut off, and none at three sizes on the real page.
- `tools/check.py` now also opens a low laptop window (1366x650). `tools/ui.py` now checks that a story opens at its beginning and that Escape leaves the page where it was.

## Round 6 (24 Dec, 09:34 to 09:47 IST)

Only a, b, d and the shared parts, on the real page with the header. Looked at: a, b and d from top to end in a low laptop window, all seven paintings of a at rest at six sizes, every model of d by mouse and by touch, all seven stories one after another, b with odd stops, menu, switcher, the keyboard in the top bar, turning a phone, reduced motion, and all words of a, b and d against both resumes.

Serious:

| Piece | Found |
| --- | --- |
| a | In low laptop windows (1366x650, 1536x730) "3,500+ registrations" was white on a white cloud |
| d | A plug that was pulled did not come apart while the mouse, or the finger that had just tapped it, was still on it |

Minor, 5 in all: closing a story in a moved the page by up to 260px, turning a phone in a could show the painting before, an empty moment between two hours in b (kept, it reads as time passing), and the sample prices of one flat differ between the model in d and the cover (kept, both are marked as sample data).

At the same time three side checks ran, which do not count as a review: all outside links and both resume PDFs are right (LinkedIn does not let a script look, so only its spelling was checked); in Safari's engine the ends of three handwritten words were cut off; and a dozen sentences in these papers were out of date.

Fixed after this round: all of it, except the two marked as kept. Also fixed: a window of exactly 9 by 10 got the phone and the laptop layout at once.

## Round 7 (24 Dec, 09:51 to 10:02 IST)

a, b, d and the shared parts again. Looked at: every painting of a, every hour of b and every section of d in a low laptop window, on a large laptop and on a phone, every model of d by mouse and by touch, 102 openings and closings of the stories (the page did not move once), a phone turned in the middle of a (same painting, within 1px), menu and switcher, 48 stops with the Tab key, reduced motion, speed on a slowed phone, and all words of a, b and d against both resumes.

Serious: nothing.

Minor, 3: the heading of Smart India Hackathon in b lay under a dark veil and looked dull, one line in the UtilDraw model of d could be read as "it is slow", and on the smallest phones held sideways a figure of MeetingIQ touched the button.

Fixed after this round: all three. Left as it is: on a phone only 320px high, held sideways, the small line with the project's name in a lies under the top bar. The name stands in the sentence below it as well.

## Round 8 (24 Dec, 10:03 to 10:13 IST)

a, b, d and the shared parts, this time with footer 2 under b and d. Looked at: every painting of a, every hour of b and every section of d at 1536x730, 1920x1000, 768x1024, 390x844 and 320x568, the models of d in an odd order by mouse and by touch, all seven stories in random order from the middle of the page, the menu, switching bodies half way down, reduced motion, and every sentence of a, b and d read as a stranger who is hiring.

Serious: nothing.

Minor, 5: in b the small time under the sun touched the word "Tuesday" in a low laptop window; with reduced motion the second Monday morning of b arrived too late, still under a night sky; "Two other days went to Microsoft Season of AI" said more than the resume does; in d, pressing "Try anyway" took away the facts about the hackathon; and "3,500+ people registered" is now "3,500+ registrations", as in the resume.

Fixed after this round: all five.

## Round 9 (24 Dec, 10:15 to 10:25 IST)

a and d, and a shorter look at b. Looked at: all seven paintings of a at rest on a phone and on two laptop sizes, and half way between two; a story opened from each painting and closed with Escape (the page did not move); every model of d untouched, half used and at its end, by mouse at 1280x720 and by touch at 412x915, with the pointer held still on a pulled plug, double presses, scrolling away and back; the Tab key through all of a and the first models of d; a phone turned in d; a and d by finger on a device slowed 4 times; reduced motion; and all words of a, b and d against both resumes.

Serious: nothing.

Minor, 4: "I was the one writing to companies" said more than the resume does, the words "Meeting ends" were tight in their box on a laptop, the word "winner" stands twice in one corner of Smart India Hackathon on a small phone, and each of the 32 flats in d is a stop of its own for the Tab key.

Fixed after this round: the first two. The other two are left as they are.

With this round every body, both footers and the shared parts have had three clean reviews in a row. The two small changes after it were looked at on five sizes and went through all automatic checks, but not through another review.

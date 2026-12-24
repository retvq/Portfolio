# Review log

One fresh reviewer per round. They get the pages, the pictures and the briefs, not the builders' reasons. They report and do not edit. "Serious" means a visitor or Ritvik would notice it and think less of the page. A piece is finished after three rounds in a row with nothing serious.

## Score

Rounds in a row with nothing serious. Three means finished.

| Piece | Round 1 | Round 2 | Round 3 |
| --- | --- | --- | --- |
| a Painted skies | 0 | 1 | 2 |
| b One Monday | 0 | 1 | 0 |
| c The Monday Paper | 1 | 2 | **3, finished** |
| d Go on, break it | 1 | 0 | 1 |
| e The quiet list | 0 | 1 | 2 |
| Footer 1, petals | 1 | 2 | **3, finished** |
| Footer 2, vignette | 1 | 2 | **3, finished** |
| Shared: covers, menu, switcher, stories | 0 | 1 | 2 |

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

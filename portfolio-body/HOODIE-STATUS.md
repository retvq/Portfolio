# The guy in the hoodie: where it stands

Made on 29 Dec 2026 between 20:30 and 21:30 UTC, after Ritvik asked for a better person on the page: the guy in the hoodie from the header, well animated, on the whole site and not only at the projects, in five versions. Brief and manual of the figure: `HOODIE.md`.

`site/index.html` on this branch opens on the first of the five. The switcher has them all, and every older body too.

On a phone: https://htmlpreview.github.io/?https://github.com/retvq/Portfolio/blob/body-variants-hoodie/portfolio-body/site/index.html (add `#ab2`, `#ac2`, `#ad2` or `#ae2` for one version).

| | Name | How he reacts | The surprise |
| --- | --- | --- | --- |
| `aa` | The calm one | Big, heavy pieces of the page land right next to him. He answers with the smallest move. | At the Smart India Hackathon the whole window tips over, and he stands exactly in its open pane. |
| `ab` | The modest one | One big sentence per screen, and he hears it. Praise makes him shy, a problem makes him lean in. | At the Grand Finale he looks behind him: who, me? |
| `ac` | The bold shadow | The light goes from morning to night. He is careful, his long shadow always dares first. | He stops, the shadow walks on without him, and comes back. |
| `ad` | Walks beside you | He has a strip of paper at the bottom of the screen and goes at the speed of your thumb. | Scroll hard and he comes after you out of breath. Leave the page alone for half a minute and he lies down. |
| `ae` | The one who answers | A printed interview. Tap the underlined words and he acts out the answer. | Tap `99.95% uptime` and he freezes. That was the other 0.05%. |

## The figure

`src/guy.js` draws a real figure (28 joints, 10,870 points) with a small WebGL engine of its own, in flat colours with an ink line, so that he fits the painted header. `src/guydata.js` holds his shape, his colours and his movements. The movements are recorded ones, blended here: Universal Animation Library 1 and 2 by Quaternius, public domain (CC0). `src/hood.js` sends the one man from part to part, so there are never two of him.

## How far it is

Each version was planned, built in three pieces, looked at by two fresh reviewers (movement, page), fixed, and looked at once more. That is one round of review, not three clean ones in a row.

Looked at in films on a phone size (390x844): every version from the end of the header to the last part, a slow scroll, a jump, the surprises, a hard scroll in `ad`. On a laptop size (1440x900): `aa`, `ac` and `ae` from end to end. Reduced motion: `ab` from end to end, the others only in parts. Every story button was tapped at phone size: each one opens the right project. No script errors, nothing wider than the screen.

Not done or not certain:

- Nothing was tried on a real phone. Whether he moves smoothly there is not known.
- The fixes of the last ten minutes were seen by the lead and one finisher per version, not by a fresh reviewer.
- After a big jump he needs about a second to run in, so the place is empty for a moment. Where a part is long, he can be out of sight above while you read its lower half.
- `ab`: the short dance at the Grand Finale is small and may not read as a dance. `ac`: the shadow's moves at UtilPulse, MeetingIQ and Multi-modal RAG are easy to miss. `ad`: the speed at which he falls behind (3500 px a second) is a guess until somebody tries it with a thumb. In `aa` a window can only be tapped once it has landed; the button under it always works.
- Between two parts he goes out at the side at the top and stands in the next part below. In a quick scroll both can be seen for a blink.
- On the real page a very faint line can show where the grain of the paper begins, while the header still paints its last picture. The header is locked, so it stays.
- The page weighs about 1 MB more than before, because his shape and his movements are in it.

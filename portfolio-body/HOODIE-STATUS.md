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


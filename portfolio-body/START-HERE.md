# Start here: finish the portfolio page

> **Update, 24 Dec 2026.** The work described here is done: five bodies and two footers stand under the locked header, and the faults listed below were worked through. What is there, how many clean reviews each piece has, what is still weak and which body to look at first is in `PROGRESS.md`, choices in `DECISIONS.md`, reviews in `QA_LOG.md`, how to run and build in `README.md`. The rules and "For Ritvik to decide" still hold, and so does the idea of the display. The suggestion there to build on `b` is from the first review, the present one is in `PROGRESS.md`. The scene table, the timings, the "To fix" and "Wording to correct" lists, the "Shared" paragraph and the footer notes describe the state before this work.

This file is the whole brief. `README.md` next to it says how to run, build and check.

- Repository: `retvq/portfolio`, branch `body-variants`, folder `portfolio-body/`
- Owner: Ritvik Vasundh. He looks at everything on a phone.

## The job

The illustrated header is finished and locked. The rest of the page is not. This folder holds five different bodies and two footers under that header, with a switcher to compare them. Bring all of them to a finished standard, then show them to Ritvik so he can choose. Do not choose for him, and do not reduce them to one.

Work on `body-variants` or a branch made from it. Never push or merge to `main`: that is the live site, and only Ritvik decides when it changes.

## Suggested order

1. Run it. Look at every body and both footers at 1440x900 and 360x682, in motion, not only as stills.
2. Correct the wording listed below.
3. Take the flowers out of body `d`. They come from the header.
4. Fix the faults listed for each body.
5. Ask for a second, independent and blunt opinion on the pages as they look now. Fix what holds up, then ask again. Stop when both agree it looks great or when rounds stop helping.
6. Test at many sizes, in more than one browser, with reduced motion and on a slow device.
7. Give Ritvik a preview he can open on his phone, with a short plain summary: what changed, which body you would pick and why, what is still weak.

## Keep this: the project display

The one part Ritvik has said he likes is a project shown on a monitor inside a painted sky. Do not lose it.

First version, approved: `site/header-only.html`, picture in `stills/approved-sky-and-monitor-original.jpg`. A rounded blue sky panel (radius 22px, 250 to 420px high), a white window inside it (9% in from each side, 17% from the top, running off the bottom edge), three pale dots, text beside it. The window was empty. He then asked for motion inside it and a better version.

Version with motion, in this folder:

- `Covers.mount(host, id)` builds the window: title bar, the label "sample data" where the numbers are made up, and the moving scene. Any element with `data-cover="<id>"` gets one through `Site.wire(root)`.
- `Site.sky(name, clouds)` builds the sky: a painting that drifts slowly over 46 seconds, with clouds crossing in front. It loads when near the screen and rests when off it.
- The scenes are HTML, SVG and two canvases, not video. `K(cover, selector, [[second, style, easing], ...], stagger)` turns seconds into looping keyframes that play, hold and wind back. They run only while visible. With reduced motion they show the finished frame.
- Each scene has its own phone layout, decided by the size of the window and not of the screen.
- `build.py` puts `.win ` in front of every rule in `covers.css` so page styles cannot leak in. Bodies must not use the class prefixes `c- u- m- b- d- h- s- r-`.

| Scene | Seconds | What moves |
| --- | --- | --- |
| `utilpulse` | 11 | Four day bars fill from 9:00 to 18:00, the rules for what counts as work tick in, three totals roll up |
| `meetingiq` | 12 | A dot falls through four ways to transcribe until one works, then three personal notes fly out |
| `crm` | 11.5 | A cursor picks floor 14, then flat 1402, and the cost sheet bars draw |
| `utildraw` | 13 | A sentence types in, three charts appear with 92, 81 and 74% sure, the first grows to full size |
| `devhack` | 11 | A field of dots, 500+ companies asked, lines reach the 60+ that said yes |
| `sih` | 11 | 500 sheets become 5, then 1 |
| `rag` | 12 | A table row and a chart bar light up, then the answer shows both sources |

Skies: day for UtilPulse, white for MeetingIQ and Multi-modal RAG, gold for the CRM, dawn for UtilDraw, dusk for DevHack, night for Smart India Hackathon. They are sky and cloud only. The clouds are taken from the header's cloud layers.

## The five bodies

| | Idea | To fix |
| --- | --- | --- |
| `a` Painted skies | The display at full size. Each project fills the screen and the next slides over it | Empty areas in the laptop windows, the same layout every time, the three facts are hidden on a phone, covered pale panels turn grey |
| `b` One Monday | The page is one working day. A clock runs, the light changes, products appear when people need them | After 3:05 am the clock races through a week while the sky stays one night, a dark cut-out cloud sits behind the word "finish", the sun is a hard disc, long empty stretches |
| `c` The Monday Paper | A newspaper. Projects are the news, bugs are the corrections | Too long on a phone, uneven columns, the corrections box fades out at its sides |
| `d` Go on, break it | Five small working models the visitor is asked to break | Header flowers, flat pastel bands, a label printed over the first letters of the RAG answer, "1 minutes sent", flowchart cards much taller than their charts |
| `e` The quiet list | One big sentence, then a list that opens | Project names alone say little to a stranger, the first row opens very tall, the opening repeats the header's sentence |

Shared: on a phone, source mark 1 in the `rag` scene covers the number 78. In the `devhack` scene the middle reads MLH, which makes it look like their event. The four lessons and the about text are word for word the same in nearly every body. At 320px wide one heading each in `d` and `e` is slightly too wide.

## The two footers

- `1` Petals into light: petals blow in, melt into a soft white, blue and pink glow, and settle into the word "Ritvik". Ritvik has not seen the name yet; ask him. The petals start while the last lines of the body are still being read, so start them later.
- `2` Slow vignette blur: blur and blue close in from the edges, then the words sharpen in the light middle.

Neither uses a picture, and that must stay so.

## Wording to correct

Use only facts that are in `src/data.js`. Add no new claims, numbers or skills.

| Where | Now | Suggested |
| --- | --- | --- |
| `d`, CRM | "The client's sales team works like this now, in Frappe instead of Salesforce." | "The screen I rebuilt in Frappe, next to the client's Salesforce. They went with Frappe." |
| `d`, opening | "Each one is on this page because something in it once went wrong." | "Small working models of things I've built. Real people broke a few of them first. Your turn." |
| `b`, 9:00 | "Showing screens was the easy part." | "We worried about the live screens. The complaints were about the clock." |
| `c`, lead | "Two people build what a hundred now open every morning" | "Built by two, running for a hundred" |

## Rules

- Header, loading curtain and the "Paper and mist" transition are locked. Change nothing in `header/`.
- Nothing from the header picture goes into a body or footer: no people, animals or laptop, no crops, no circular views.
- No meadow, landscape or sky picture in a footer, and no footer that looks like the header.
- Colours: page #EAF1F8, navy #0B2E63, blue #1F7FC0, cream #FFF8E6, yellow #F2E77E. Type: Instrument Serif, Hurricane for a script word, Inter Tight.
- Not wanted: photoreal or generated-looking art, doodles, orange, bright direct colours, green bodies, generic bento or notebook layouts, medals, uptime widgets, cut-out cloud shapes, a sky that follows the local time, a blur that acts like a wipe.
- One normal scroll speed after the header. Name and Connect always visible. No scroll bar. Fast on weak phones.
- Copy: plain and human, no em dashes. Two national-level hackathon wins. 500+ is the number of proposals. Made-up data is labelled as sample data.
- Free tools only.
- Check everything before showing it. Say plainly what is weak. If you disagree with a request, say so before building it.

## For Ritvik to decide

- Which body, or whether to join them. One suggestion from the first review: `b` as the spine, with the plugs and the fake clicker from `d` and the corrections from `c` inside it.
- Whether the petals should spell his name.
- When any of it goes live.

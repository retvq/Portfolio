# Brief: the second round, "with room to breathe"

SCRATCH is any folder outside the repo for pictures and worktrees. `slot` there was a small wrapper that let at most four browsers run at once.

## What Ritvik asked for
He likes the ideas and concepts of the five bodies a to e, d with footer 2 most of all. His one complaint is that all of them are overcrowded: wherever the page stops, the whole screen is filled and there is no room. He wants cleaner, less crowded versions, several of them and really different from each other, that keep what was good. The old ones stay as reference.

He looks at everything on his PHONE first.

## The one rule everything else bows to: ONE THING PER SCREEN
Stop the page at ANY scroll position: the eye finds one thing, and there is quiet around it.
- A screen holds at most: one short headline, one short sentence (up to about 14 words), one object, one small link. Often less. Some screens hold only a sentence, or only an object.
- No paragraphs. No second column of text. No lists longer than 3 to 5 very short lines, and those stand alone. No rows of numbers. No captions explaining captions. No labels, tags, badges, kickers or counters unless the idea needs them.
- Everything longer lives in the story sheet that already exists (`<button data-story="utilpulse">`): it opens with one tap and tells the whole story. Trust it. Cutting is the job.
- Margins are the design. On a phone: 24px or more at the sides for text, and generous air between one thing and the next, so that two sections never compete on one screen. Air is held by composition: placed on purpose, not leftover holes. Never a screen that is completely empty.
- Fewer sizes of type: at most three in the whole body. Big things may be big, small things few.
- Motion is slow, single and quiet: one thing moves at a time.
- The body is short: about 6 to 10 phone screens in all. Not everything needs its own screen. Say fewer things.
`python3 tools/calm.py <letter> phone` (and laptop) measures it: words, things and filled area at every quarter screen. Your body must come out "calm" on both. That is the floor, not the goal: your eyes decide. For comparison, body d has 33 words usually and 128 at most on a phone; you want about 15 and never above 40.

Clean does not mean bland. It must still feel like the hand that made the header: painterly, airy, warm, confident, a little funny. One memorable idea, done with restraint, perfect type, perfect spacing. Not a generic minimal template (no grey-on-white startup page, no bento, no identical cards).

## What it stands under and above
Above: a locked illustrated header (painted sky, friends on a meadow, "I build AI that still works on Monday. And the Monday after.", mist, then "I'm an AI developer in Bengaluru. I build agents, retrieval systems and the plumbing around them, and I stay until they hold up in real use..." and a "See the work" button). Pictures: SCRATCH/look/head-p.jpg, SCRATCH/look/head-w.jpg. So nobody needs to be introduced again.
Below: a footer ("From the first call to the Monday after.", mail button, LinkedIn, GitHub, both resumes). So the body does NOT need its own contact section or resume links: end on something quiet that hands over.
The old bodies, for reference: SCRATCH/n/d-0.jpg (body d on a phone, the one he likes best and finds too full) and stills/body-*-phone.jpg.

## What he loves, keep it
A project shown on a MONITOR (white window, three pale dots) inside a PAINTED SKY, with its small moving picture playing. Use `Site.sky(name,clouds)` and `data-cover="<id>-calm"`: a new QUIET set of moving pictures, one thing moving in a mostly empty window, is being drawn right now by a colleague (src/covers-calm.js; placeholders until then; run SCRATCH/bin/sync now and then to get the latest). The old busy covers (`data-cover="utilpulse"`) are too full for this round: do not use them in the page. A simple model of your own in a window is fine if your idea needs one; keep it as empty as the rest. Sky around a window counts as air when it is calm: 0 or 1 cloud.

## What the page has to carry (lightly)
All seven projects are there and each opens its story (`data-story`): utilpulse, meetingiq, crm, utildraw, devhack, sih, rag. They do NOT all need equal size: a few may be large and the rest a quiet line of names. At least three or four monitors in skies in the whole body, unless your idea says otherwise.
Also, each in one short screen or less: his work now (on-site at L&T Finance for Utilitarian Labs), how he works (id="approach", ONE thought, not four lessons), the two national hackathon wins, and one light mention of Microsoft Season of AI (speaker, twice) and three international IEEE conferences (organising host, about 900 people). These may share a screen only if it stays calm; a sentence can carry several.

## Facts and words
Facts ONLY from src/data.js (read its header, WORK, NOW, HACKS, ME). Invent no result, quote, client or number. MeetingIQ: he built it alone. UtilPulse: two core developers. UtilDraw: alone. The CRM client is not named. 500+ is the number of proposals nationwide. DevHack is a partner of Major League Hacking, not theirs. TWO national wins (Smart India Hackathon 2024, Smart Agro Hackathon 2023). Made-up data in a window is labelled "sample data" in its bar.
Plain, human, first person "I", a little dry humour. No em dashes, no " - " as a dash, no buzzwords, no "not X, but Y", no triple lists for effect, no tidy one-liner aphorism after every item. Never write Kubernetes, Electron, 4x, or the name of any AI coding tool or model vendor, on the page or in files.
Your words live inside your own file, not in data.js. Do not reuse sentences of the old bodies, except in variant f.

## Look
Page #EAF1F8, navy #0B2E63, blue #1F7FC0, cream #FFF8E6, yellow #F2E77E as a rare accent, and the colours of the painted skies. Instrument Serif for display, Hurricane (class "sc") for one word or phrase now and then, Inter Tight for text. Body text at least 16px on phones, labels at least 12px. Text on a sky keeps 4.5:1 contrast.
NOT wanted: photoreal or generated-looking art, doodles, orange, bright direct colours, green bodies, bento, notebook, medals, uptime widgets, cut-out cloud shapes, circular views, a sky that follows the local time, a blur that acts like a wipe, eyebrow labels above headings, identical cards in rows, Mughal imagery, anything taken from the header picture (people, animals, flowers, meadow).
One normal scroll speed: no scroll hijack, no vertical scroll-snap. Sticky pieces are fine. The top bar (60px phone, 78px laptop) covers the top: keep things clear of it. Laptop too: 1440x900 must be as calm as the phone and really composed for the width, not a phone column stretched.

## Plugging in
`BODIES.x={n:'Name',d:'one plain line for the switcher',html:function(){return '...'},init:function(root){return {frame,size,kill}}}`. See src/e.js for the shape and src/main.js for the helpers (Site.sky, Site.wire, Site.go, Site.glide, Site.ico, .rv = appears once). The first section has id="work", the how-I-work one id="approach" (data-off = pixels kept free above it). `frame()` runs on scroll: keep it cheap, return true only while something still moves on its own. `kill()` must undo every listener and timer.
Reduced motion: everything readable, nothing moving, final states shown. Touch targets 44px. Keyboard works. Animate only transform and opacity. Scope all your CSS to `.body-x` and use only class names that begin with your own prefix `x-` (your letter). Class prefixes c- u- m- b- d- h- s- r- q belong to others: if your letter is h or m, use the prefix hh- or mm-.
Readable code, short comments, real line breaks.

## Working
- Work ONLY in your worktree SCRATCH/wt/<letter>/portfolio-body and touch ONLY src/<letter>.js and src/<letter>.css (and, if you must, new pictures in site/sc/ named <letter>-*). header/ is locked. Never commit site/index.html or site/dev.html.
- `export PYTHONDONTWRITEBYTECODE=1`, `python3 build.py`, then look. EVERYTHING that opens a browser goes through SCRATCH/bin/slot (4 cores are shared by ten people): `SCRATCH/bin/slot python3 tools/tour.py "dev.html#f2" 390 844 1 SCRATCH/look/<letter>/p .5 700` (whole body, half-screen steps, contact sheets) and `SCRATCH/bin/slot python3 tools/shoot.py ...` for single places. Each run under a minute. Never run "playwright install".
- LOOK at your pictures with the Read tool, single screens at real size too, like a strict art director. At each stop ask: what can go? Then take it out. Iterate: three rounds of looking at least.
- Before you finish, all of these pass: `tools/calm.py <letter>`, `tools/check.py <letter>`, `tools/ui.py <letter> phone` and `laptop`. Also look at 360x682, 768x1024, 1366x650.
- Commit in your worktree, plain short messages. Identity is already set: do not touch git config, add NO co-author or tool lines (a hook rejects them; that rule is the owner's). Do NOT push and do not merge into other branches.
- Kill only processes you started.

## The ten as a set (added 29 Dec)
He will flip through all ten with the switcher on his phone. Seen one after the other they must not look alike, and the first window is what he sees first. Until now seven of them opened with the same UtilPulse window (a blue bar and the word "working"). So:

| Body | First project | Pictures |
| --- | --- | --- |
| f | MeetingIQ, its four plugs | its own |
| g | MeetingIQ, its voice bars | its own |
| h | Real estate CRM: a tower with one lit window, after hours | set A |
| i | UtilDraw | set B |
| j | UtilPulse | set B |
| k | UtilPulse | set A |
| l | UtilPulse, the 100 | set B |
| m | MeetingIQ, a line of light in the high blue | set A |
| n | MeetingIQ ("I built it by myself") | set B |
| o | MeetingIQ, the painted note | its own |

- Set A is `data-cover="<id>-calm"`, set B `data-cover="<id>-calm-b"`: the same projects, drawn as quite different pictures. A body uses its own set everywhere, unless a picture of the other set clearly suits a place better.
- The order of the other projects is free. Two bodies must not share a sentence.
- A dark sky that fills the screen gets fog from the header's pale mist behind the bar. `Site.clear(true)` takes that mist away while the dark is behind the bar, `Site.clear(false)` puts it back. Call it from `frame()` only when it changes; `kill()` puts it back too. Never touch the header itself.
- The page is only true with the header above it: `index.html#x2`, not only `dev.html`. Some faults show only there.

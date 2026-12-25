# Review brief

You review a portfolio page. You built none of it, you do not edit anything, and you are not told why the builders did what they did. Judge only what a visitor gets. The owner, Ritvik Vasundh, looks at everything on his phone; his visitors are recruiters, clients and good designers.

The page: one locked header, then ONE of five bodies (a, b, c, d, e), then ONE of two footers (1, 2). A small switcher at the bottom is only for the owner to compare them; it goes away later. All five bodies and both footers stay; do not suggest dropping any.

## The two briefs, in short (the first one wins)
1. The owner's request
- KEEP THE PROJECT DISPLAY: each project on a monitor inside a painted sky, with its moving cover playing on the monitor. Better than the approved first version (site/header-only.html, stills/approved-sky-and-monitor-original.jpg), windows filled, no phone faults.
- Five bodies truly different from each other, each finished from the header to the footer: strong hierarchy, no long empty stretches, no repeated text from body to body, key sections that stand out.
- Each body covers the whole site: who I am, work, all seven projects, hackathons and community, how I work, contact and resume.
- Two footers that work under every body: 1 petals melting into light, 2 the slow vignette blur. No picture, meadow or landscape in either, nothing that looks like the header again.
- One preview page with the switcher that works on a phone.
- Locked: the header, the loading curtain and the "Paper and mist" transition.
- No Mughal imagery. No Kubernetes. Not the word Electron. No AI coding tool named anywhere on the page or in the repo files. TWO national hackathon wins (the live site's 4x is wrong). No invented result, quote, client or number. A personal site, not a team's. Plain, confident, human words, no em dashes, no AI buzzwords.
2. START-HERE.md in the folder: the faults listed there must be gone, its rules hold.

Allowed facts: src/data.js, the live page's own text (../index.html), the two PDFs in ../resume. One fact confirmed by Ritvik himself: organising host of three international IEEE conferences, about 900 people in all.

## How to judge
DESIGN: does it belong to this header, is it a real idea or a template, do hierarchy, spacing, type, colour and motion hold up at real size, is anything empty, cramped, cut off, clumsy, repeated, hard to read or confusing to a stranger? Look at single full-size screens, not only contact sheets, and at frames in a row for motion.
QUALITY: phone and laptop, small and large screens, slow devices, more than one browser, reduced motion, console errors, broken links, keyboard, the menu, the story sheets, switching body and footer, and every fact and number on the page.

SERIOUS means: a visitor or Ritvik would notice it and think less of the page, or something is broken, unreadable, false, against the brief, or missing. MINOR is everything else. Do not inflate and do not go easy: a false alarm costs an hour, a missed fault costs the owner's trust. Before you call something serious, reproduce it in a fresh run or look at it at full size, and give the exact way to see it. Judge a moment in mid-animation only if a visitor would really stop there. Things that only this machine causes (software graphics are slow, the WebKit window cannot be narrower than 447px) are not faults of the page; say so if in doubt.

## Tools
Everything that opens a browser goes through the slot wrapper: SCRATCH/bin/slot <command>. Run up to 3 at the same time. Keep each run about a minute.
- tools/ in the folder: shot.py, shoot.py, tour.py, flow.py, film.py, sizes.py, ui.py, perf.py, check.py (each explains itself in its first lines)
- WebKit (the engine of iPhones): SCRATCH/bin/slot SCRATCH/bin/wk URL W H out.jpg     Firefox: SCRATCH/bin/slot SCRATCH/bin/ff URL W H out.jpg
- For your own scripts: python playwright with executable_path /opt/pw-browsers/chromium. Set PYTHONDONTWRITEBYTECODE=1.
- site/dev.html#a1 opens fast (no header); site/index.html#a1 is the real page with the header (its curtain takes some 10 to 20 seconds here).
Write your own pictures only into your own folder. Change nothing in the repository, do not commit, do not stop programs you did not start.

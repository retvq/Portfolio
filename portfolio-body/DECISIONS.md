# Decisions

Choices made while finishing the bodies and footers, so that none of them is a surprise. Newest last.

## Setup

- Work happens on `body-variants` only. `main`, the live site and `header/` are not touched.
- The covers, the footers and the story sheet each got their own source file (`covers-1`, `covers-2`, `foot-1`, `foot-2`, `story.css`), so that each has one owner. Nothing on the page changed with this step.
- Commits are not signed: the only signing key on the machine used for this work is not Ritvik's. Commits made during this work carry his name only. The first two commits on the branch are older and carry another name; taking that out would mean rewriting a pushed branch, so it is left for him to decide.
- Each review round is done by one fresh reviewer who built nothing and looks at design and quality together. Ritvik asked for one reviewer instead of two. A piece still needs three clean rounds in a row.

- Preview: htmlpreview.github.io, because it needs no account, no deployment and no change to the repository settings. raw.githack.com also works but shows a notice with adverts first. No Vercel project was created.

## Facts

- "Three international IEEE conferences, about 900 people" stays in The Monday Paper. It is not in `src/data.js`, on the live site or in the resumes, so it was going to be removed, but Ritvik confirmed it on 24 Dec. `src/data.js` gets it too, so that it has a source.
- The second national win is named from the resumes: Smart Agro Hackathon 2023, next to Smart India Hackathon 2024.

- Open to: forward deployed and applied AI roles (live site) and freelance work (the approved header says "open for freelance"). For a few hours on 24 Dec the footers left freelance out, because it is not on the live site or in the resumes. That was a mistake, the header had been overlooked as a source.
- The share of sponsors is worded as in the resumes, "most of them", not "about 50".
- The conferences line is in all five bodies, worded differently in each, so that it stays whichever body is chosen.

## Design

- The covers no longer play from an empty window. They open full, and the motion changes what is there.
- DevHack's cover says DevHack in the middle. Major League Hacking is one of the names around it.
- The 11 flower pictures that body d had taken from the header are deleted, because nothing uses them any more. The header keeps its own.
- The petals spell "Ritvik". `WORD` at the top of `src/foot-1.js` turns it off, and `?word=off` in the address shows the ending without letters.
- The Monday Paper is 8.9 screens on a 360x682 phone before the footer begins, down from about 13. Seven readable monitors take about three of them; shorter would mean dropping stories.
- Lengths on that phone from the end of the header to the end of the page, footer 2 included: a 14, b 16.2, c 11.2, d 15.6, e about 8.7 screens. Footer 2 is 2.3 screens tall and its first screen slides over the end of the body. Footer 1 is 2.1 screens and comes after it.

- The preview opens on body d with footer 2 when the address names no pair. Ritvik asked for this.

## Left open for Ritvik

- Which body, or whether to join them.
- Whether the petals in footer 1 should spell his name.
- When any of it goes live.
- Two small changes to the locked header, both left alone because it is locked:
  - The header picture stays in memory while the visitor reads far below it. Hiding it once it is more than half a screen away cut the work on a slowed-down phone from 724 to 286 ms per second in a throwaway copy, and it came back normally when scrolling up. This is the biggest speed gain still open.
  - The pale strip behind the top bar can show as a light band over the dark blue corners of footer 2. It could fade out there.

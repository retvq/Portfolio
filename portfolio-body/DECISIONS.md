# Decisions

Choices made while finishing the bodies and footers, so that none of them is a surprise. Newest last.

## Setup

- Work happens on `body-variants` only. `main`, the live site and `header/` are not touched.
- The covers, the footers and the story sheet each got their own source file (`covers-1`, `covers-2`, `foot-1`, `foot-2`, `story.css`), so that each has one owner. Nothing on the page changed with this step.
- Commits are not signed: the only signing key on the machine used for this work is not Ritvik's, and commits carry his name only.
- Each review round is done by one fresh reviewer who built nothing and looks at design and quality together. Ritvik asked for one reviewer instead of two. A piece still needs three clean rounds in a row.

- Preview: htmlpreview.github.io, because it needs no account, no deployment and no change to the repository settings. raw.githack.com also works but shows a notice with adverts first. No Vercel project was created.

## Facts

- "Three international IEEE conferences, about 900 people" stays in The Monday Paper. It is not in `src/data.js`, on the live site or in the resumes, so it was going to be removed, but Ritvik confirmed it on 24 Dec. `src/data.js` gets it too, so that it has a source.
- The second national win is named from the resumes: Smart Agro Hackathon 2023, next to Smart India Hackathon 2024.

## Left open for Ritvik

- Which body, or whether to join them.
- Whether the petals in footer 1 should spell his name.
- When any of it goes live.

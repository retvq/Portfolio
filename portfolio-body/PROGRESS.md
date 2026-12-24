# Progress

Times are IST, 24 Dec 2026. Nothing is merged and `main` is not touched: you choose.

## What is there

- **Project display and its seven moving covers.** Kept, and redone: the windows are full from the first frame, every scene has its own phone layout, and they stay readable on a phone held sideways.
- **Five bodies**, each from the header to the footer, each with its own words. Every one covers all seven projects, who Ritvik is, his work now, hackathons and community, how he works, contact and both resumes.
- **Two footers** that work under every body.
- **Preview page** with a small switcher that steps out of the way of links and words.
- **Tools.** `tools/check.py` is the one command to run before showing a body. `tools/models.py` opens every model of body d in every state. `tools/stills.py` takes the pictures of the bodies and footers in `stills/` again, `tools/flow.py` the ones of the header running into them.
- **Every fault listed in START-HERE.md** was worked through one by one, and a reviewer checked the list in round 1.
- **The build** runs from a fresh clone and gives exactly the page that is on the branch.

## Reviews

Nine rounds with one fresh reviewer each, who built nothing and only reported. A piece counts as finished after three rounds in a row with nothing serious. **All five bodies, both footers and the shared parts got there**: `c` and both footers in round 3, `e` in round 4, `b` and the shared parts in round 8, `a` and `d` in round 9.

Small changes that came after a piece was finished went through the automatic checks, but not through three more rounds: one sentence in a and the space around two words in d after round 9, and the words about freelance work in the footers and in e after round 5.

What each round found is in `QA_LOG.md`.

## Length

In screens of a 360x682 phone, from the end of the header to the end of the page, with footer 2: a about 14, b 16, c 11, d 16, e 9. With footer 1 each is a bit less than a screen longer.

## Still weak

- Nothing was tried on a real phone. Chrome, Firefox and the engine of Safari were tested on a computer without a graphics card, so how smooth it feels on your phone is still open. Please look at that first.
- b is the longest body and the heaviest on a weak phone.
- d keeps the most in memory, because its models really work.
- Somebody who uses only the keyboard has to press Tab 32 times to get past the flats in d.
- The first moment of footer 1, when the petals are made, takes about a quarter of a second on a weak phone.
- The header picture stays in memory below the header. Letting go of it would be the biggest gain in speed left, but the header is locked. See "Left open" in `DECISIONS.md`.
- LinkedIn does not let a script look at a profile, so that link is only checked by its spelling. One click settles it.

## Which body I would pick

**a, Painted skies.** The project on a monitor inside a painted sky is the best thing on this page, and a shows it as large as it can be: one project fills the screen, then the next sky slides over it. It continues the header instead of starting something new, a stranger understands it in seconds, and nobody has to press anything to see the work.

Second choice: **d, Go on, break it**. It proves the most, because visitors try the ideas themselves, but it asks more of them. b is the most memorable, and also the longest. c has the best voice. e is the one for people in a hurry.

If you want to join two: a, with the four wires from d in place of its MeetingIQ painting.

Footer: 2 under a, because the slow blur ends the skies quietly. Footer 1 if you like your name in petals.

## Preview

The link in `README.md` opens the whole page on a phone, from this branch.

# Header to page effects

Four saved effects for the moment the illustrated header turns into the rest of the page. They are kept here for later and are not used on the live site.

| Effect | id | What happens |
| --- | --- | --- |
| Living mist | `mist` | Drifting mist climbs out of the grass until it becomes the page |
| Petals in the wind | `petals` | A breeze lifts the painting away as petals |
| Up through the clouds | `clouds` | The camera looks up, flies into the clouds and comes out above them |
| Wide brush | `brush` | Broad strokes of sky white paint the page over the picture |

## Try them

From this folder run `python3 -m http.server`, then open `http://localhost:8000`. The bar at the bottom switches between the four and plays them. Add an id to the address to open one directly, for example `#clouds`.

## Files

- `index.html`: the working demo, complete on its own (the code of the two files below is already inside it)
- `effects.js`: the drawing code for each effect (WebGL2)
- `transitions.js`: length, timing and text behaviour for each effect, plus the picker
- `.webp`, `.jpg` and `fonts/`: artwork and fonts the demo loads

## How it works

The header stays pinned while the visitor scrolls. It is drawn into a texture, and one shader turns that texture into the page as a progress value `p` goes from 0 to 1. After that the page scrolls normally.

To change the feel of an effect, edit its line in `transitions.js` and make the same change in `index.html`:

- `h`: scroll length, in header heights
- `exit`: when the headline fades, as start and duration
- `nav`: when the menu turns from white to navy
- `sI`: how far the painted layers move while the effect runs

Browsers without WebGL2 show the header without the effect.

# The Name Travels

A guided, single-page website asking how **Dar Yema** (دار يمّى), a Maghrebi restaurant at Doha Oasis, Printemps Doha, uses its name, its labels, its room and its Fridays to sell “home” and “the Maghreb”, and who that home is for.

76-324 Language and Place.

Created for 76-324 Language and Place, Carnegie Mellon University in Qatar, Fall 2026.

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Structure

```
index.html      page content: opening, seven stops and the answer
css/styles.css  design tokens in :root, then layout and components
js/main.js      page turning, switchers and presenter keys
photos/         my own field photographs (P-numbers match my evidence log)
photos/restaurant/  the restaurant's own photos, credited on the page
audio/          background sound taken from my own visit video
```

## Presenting

The site shows one page at a time. Use the Next and Back buttons, the numbers at the top, the arrow keys or a clicker.

## Notes

- Fonts (Cormorant Garamond, Jost, Amiri, Aref Ruqaa) load from Google Fonts.
- Sound starts only if the visitor chooses it, and the button at the top turns it off or on.
- The clip records the music playing in the restaurant on October 19; the music itself belongs to its performers.
- The map is a simplified drawing, not a reference for borders.
- Motion respects `prefers-reduced-motion`.
- Photos in `photos/` are my own. Photos in `photos/restaurant/` belong to their owners (restaurant website gallery and the restaurant's Google Maps uploads) and are used with credit for a class project. The logo in the same folder belongs to the restaurant.
- Photo P24 shows a staff member and is deliberately left out until I have permission.

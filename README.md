# John Simmon Abastas — Portfolio

Personal portfolio styled after a Dota 2 player profile. Static **HTML** and **Tailwind CSS v4**, with original SVG artwork.

## Develop

```bash
npm ci
npm run dev     # rebuild CSS on change
npm run build   # write assets/output.css (commit this file)
```

Open `index.html` in a browser, or serve the folder with any static server.

- `assets/snow.js` adds snow from Nov 24 to Jan 6. Add `?snow=1` to preview it.
- `assets/nav.js` highlights the current section in the navigation.
- `assets/email.js` offers copy, Gmail or the email app; without JavaScript the links are plain `mailto:`.
- `assets/projects.js` animates the project rows; without JavaScript they still open instantly.
- The Playstyle graph is inline SVG in `index.html`. Its shape is self-rated, not measured.

Not affiliated with Valve. Dota 2 is a trademark of Valve Corporation.

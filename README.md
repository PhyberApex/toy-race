# Spielzeug-Rennen 🎁

A phone companion for a toy shopping race: a child gets a 100 € budget and packs
whatever they want. The page shows what is packed and how much budget is left, in
a way a young child can read without knowing prices.

**Live:** https://phyberapex.github.io/toy-race/

The interface is in German.

## How it works

- **Budget bar.** Ten 10-euro notes that empty as toys go in, plus one big
  "noch 37 €" number.
- **Adding a toy.** A cash-register keypad: typing `1 2 9 9` gives 12,99 €.
  A photo of the toy is optional.
- **Swapping.** Tapping a toy parks it on a "Vielleicht später" shelf and gives
  its money back. Tapping it there packs it again.
- **Over budget.** Nothing is blocked. The overspend sticks out of the bar in
  amber, and the toys whose removal alone would fix it pulse.
- **Two views.** The 👧 button switches to the child view, which hides the add,
  delete and reset controls and shows prices rounded up to whole euros. 🔧
  switches back to the parent view with exact prices.

## Using it in the shop

1. Open the link in Chrome on Android and add it to the home screen.
2. Load it once while online. After that it works without reception.
3. Add toys in the parent view, then hand over the child view for deciding.
4. 🗑️ starts a new race and clears everything.

The cart is saved on every change, so a reload or a closed tab loses nothing.
The screen stays awake while the page is open.

## Privacy

Everything stays on the phone. The cart lives in `localStorage` and the photos in
IndexedDB. The page makes no requests besides loading its own files.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: markup, styles and script, with no dependencies |
| `sw.js` | Service worker that serves from cache first and refreshes in the background |
| `manifest.webmanifest` | Name, colours and icon for the home screen |

There is no build step. To run it locally, serve the folder over HTTP, since the
service worker does not run from `file://`:

```sh
python3 -m http.server 8000
```

To change the budget, edit `BUDGET` (in cents) at the top of the script in
`index.html`. The bar always draws one note per `NOTE` cents.

## Deployment

GitHub Pages serves the `main` branch from the repository root, so a push to
`main` is a deploy. Because the service worker answers from its cache first, a
phone needs two reloads to show a new version.

## Author

Made by [Janis Walliser (PhyberApex)](https://phyberapex.de).

## License

[MIT](LICENSE)

# Comilla University Research Society (CURS) — Website

Static, responsive website for the student-led, non-profit CURS at Comilla University.

## Structure
- Home: `index.html`
- About: `about.html`
- Events: `events.html`
- Team: `team.html`
- Contact: `contact.html`
- Assets: `assets/css/styles.css`, `assets/js/main.js`, `assets/img/favicon.svg`

## Quick start
Open `index.html` in your browser. No build step needed.

### Local server (optional)
You can serve locally for cleaner routing and faster reloads:

```bash
# Option 1: Python 3
python -m http.server 5173
# Option 2: Node (if installed)
npx serve . -l 5173
```
Then open http://localhost:5173

## Customize
- Replace placeholder text (mission, events, team) across pages.
- Update social links and email in `index.html` and `contact.html`.
- Replace Formspree endpoint in `contact.html` with your form ID or your own backend.
- Adjust colors and spacing in `assets/css/styles.css` (CSS variables at the top).
- Swap `assets/img/favicon.svg` with your own logo.

## Hosting
- GitHub Pages: push this folder and enable Pages for the repository (root).
- Netlify/Vercel: drag-and-drop or connect the repo; set publish directory to root.

## Accessibility & notes
- Keyboard-friendly nav and visible focus styles.
- High-contrast theme; test your own images and logos for contrast.
- All pages share a consistent header/footer; keep links in sync.

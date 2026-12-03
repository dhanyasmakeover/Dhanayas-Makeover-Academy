# Dhanya's Makeover Academy, Coimbatore

Single-page luxury landing website (HTML5, CSS3, vanilla JS, Font Awesome).

## Run
Open `index.html` in a browser, or serve the folder (e.g. `python -m http.server 8000`, or the preview in Google Antigravity).

## Structure
- `index.html`: all 12 sections on one page, anchor navigation
- `css/style.css`, `css/responsive.css`: styles and breakpoints
- `js/script.js`: menu, filters, lightbox, blog expand, WhatsApp enquiry
- `images/placeholder.svg`: local fallback if a remote photo fails

## Customise
- WhatsApp number: `WA` at top of `js/script.js`
- Courses, gallery, blogs: arrays in `js/script.js`
- Photos: demo images load from Unsplash. Replace with your own files in `images/` for production (change the `U()` helper or `src` values).
- Social links: footer in `index.html`

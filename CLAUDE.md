# Kite

- No build step and no dependencies: plain HTML, CSS and ES modules, as they are.
- Settings live in `settings.js` (`DEFAULTS`, `load`, `save`, `set`); a new setting gets a default there and a test in `tests/settings.test.js`.
- Colours are the CSS variables at the top of `styles.css`; use them rather than new literal colours.
- Keep the page accessible: real form controls, labels, focus outlines.
- Run `make test` before you finish.

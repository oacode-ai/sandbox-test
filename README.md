# Kite

The settings screen of Kite, a small notes app: plain HTML, CSS and JavaScript, with no build step
and no dependencies. oacode's draft pull requests are tested on it.

- `index.html`, `styles.css`, `app.js`: the page.
- `settings.js`: each setting's default, and how settings are read from and saved to the browser.
- `tests/`: unit tests for `settings.js`.

Run it with `python3 -m http.server 8000` and open http://localhost:8000. Test it with `make test`
(Node 22 or later).

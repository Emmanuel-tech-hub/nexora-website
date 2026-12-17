# NEXORA website

**Smarter Systems. Better Business.**
The website for NEXORA, an AI automation and business systems studio founded by Emmanuel Nyong.

- Static site: `index.html`, `css/style.css`, `js/main.js` (EN/FR), `js/config.js` (settings)
- Brand assets in `brand/` (logo light/dark, symbol, favicon, brand board). Rebuild them with `py brand/make_brand.py`.
- Contact form: set `formEndpoint` in `js/config.js` (for example a Formspree endpoint) to receive messages by email. Until then, the form copies the message and opens LinkedIn.
- Hosted on Render as a static site (publish directory: repository root).

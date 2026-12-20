# PyMatician website

Plain HTML + CSS + one small script (`site.js`). PyMatician is a trading name of Freya Jensen, a UK sole trader. Freya handles enquiries and quotes. Amalie is the lead scientist.

The three projects are example work built on public mission data and a synthetic dataset. They are labelled as examples, not past client projects.

## Before publishing

1. Add the postal address. Every page has the marker `<!--ADDRESS-->` (footer, privacy policy). Replace it in one go, for example:

   ```
   sed -i 's|<!--ADDRESS-->|Address: 1 Example Street, Winchester, SO23 0AA.|g' *.html projects/*.html
   ```

2. In the repository settings, go to Pages and tick **Enforce HTTPS**.
3. Have the privacy policy and terms checked by someone qualified. They are plain-English drafts, not legal advice.

## Things to know

- `site.js` builds the email links in the browser so the address is not in the page source for spam bots. The address is set at the top of that file.
- The site sets no cookies and has no analytics. If you add analytics, use a cookie-free tool (for example Cloudflare Web Analytics), then change the "Cookies and tracking" section of `privacy.html`.
- Images are WebP, at most 1600 px wide. Fonts (IBM Plex Sans, SIL Open Font License) are in `assets/fonts`, so the site makes no calls to Google.
- Social preview image: `assets/og-image.png` (1200 x 630).
- If you add a page, add it to `sitemap.xml` as well.

## Preview

Open `index.html`, or run:

```
python -m http.server 8000
```

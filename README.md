# EyeSpot Camera Installation — website

A single-page, responsive marketing site for EyeSpot Camera Installation Pty Ltd.

## Files

- `index.html` — all page content, SEO metadata and structured data
- `styles.css` — design system and responsive layout
- `script.js` — mobile menu, scroll effects, FAQ accordion, camera-feed clock, quote form
- `assets/` — logo, photos, favicon and social sharing image
- `robots.txt` / `sitemap.xml` — search engine files

No build step or framework is required. Open `index.html` in a browser or upload the
folder to any static host (cPanel, Netlify, Vercel, Cloudflare Pages, etc.).

## Before going live

1. **Confirm the details I filled in from the brackets:**
   - Service areas: Greater Tzaneen, Modjadjiskloof, Giyani and surrounding Limpopo.
   - Hours: Mon–Fri 08:00–17:00, Sat 08:00–13:00, closed Sundays/public holidays.
   - Warranty: 12-month hardware, 6-month workmanship.
   - Packages include DVR/NVR, hard drive, cameras, cabling, installation, mobile viewing setup and a free site assessment.
   - “Up to 4 / 8 / 16 cameras” reflects the channel count; adjust if your packages differ.
2. **Check the “Most popular” label** on the 8-channel package — change or remove it in `index.html` if you prefer.
3. **Domain:** SEO metadata uses `https://www.eyespotptyltd.co.za/`. Update it if the live domain differs.
4. **Quote form:** it opens WhatsApp with the visitor’s details pre-filled; there is no server or database.
   The number is set to `27724951021` in `script.js` and in the WhatsApp links in `index.html`.
5. **Email/phone:** updates are needed in the header, contact card and footer.

## Editing common items

- Prices and package features: search for `package__price` and `package__list` in `index.html`.
- FAQs: search for `faq-item` in `index.html`. The first item is open by default.
- Colours: edit the custom properties at the top of `styles.css` (`--red`, `--ink`, `--cream`).
- Photos: replace files in `assets/` and keep the same names, or update the `src` paths.

## Notes

- Fonts load from Google Fonts; the site falls back to system fonts when offline.
- The quote form works without a backend. If you later add a form service, replace the submit handler in `script.js`.

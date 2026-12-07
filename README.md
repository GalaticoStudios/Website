# Galatico Studios Website

The marketing website for Galatico Studios, a UK studio building interactive experiences,
AI tools and apps for clients (with our own games shown as proof of craft). This is a
plain static HTML/CSS/JS site - no frameworks, no build tools, no npm dependencies -
built so it can be hosted directly on GitHub Pages.

## Project structure

```
index.html                   Home page (must stay at repo root - see note below)
404.html                      Custom "page not found" page (must stay at repo root)
favicon.ico                   Browser tab icon
site.webmanifest              Basic PWA manifest (name, theme color, icon)
robots.txt                    Search engine crawl rules
sitemap.xml                   Search engine sitemap

Pages/
  services.html                Services, grouped by client outcome (each block has an #anchor)
  work.html                    Client case studies (expandable Challenge / Built / Tech / Outcome)
  our-games.html               Our own games (currently Galatico): trailer, Steam, press kit
  about.html                   Short studio page
  contact.html                 Booking embed + email / enquiry links
  legal-notice.html            Placeholder legal page
  privacy-policy.html          Privacy policy
  terms-and-conditions.html    Placeholder terms page

assets/
  css/
    base.css                  Reset, CSS variables (navy/white colours, spacing, type), base typography
    layout.css                Navy header/nav, page hero, sections, navy footer
    components.css            Buttons, cards, tags, testimonials, steps, CTA band, video embed, cookie banner
    pages/                    One stylesheet per page (home, services, work, our-games, about, contact)
  js/
    main.js                   BOOKING_URL (Book a call), mobile nav, footer year, reveal-on-scroll
    cookie-consent.js         Cookie/privacy notice banner (localStorage-backed)
    logos-data.js             Client/partner logos for the home page strip
    services.js               Services page: typing terminal, consultancy chat and old-to-modern UI animations
  media/
    logo/                     Studio logo
    games/                    Per-project images
    logos/                    Client/partner logos
    icons/                    Manifest icon(s)
```

> **Why isn't everything under `Pages/`?** GitHub Pages (using the simple "deploy
> from branch" hosting, no Actions workflow) requires `index.html` and `404.html` to
> sit at the actual published root - it won't serve a subfolder as `/`, and it won't
> use a custom 404 page that isn't at the root. Every other page lives in `Pages/`.

## Editing content

- **Book a call / Google Calendar**: the booking link
  (https://calendar.app.google/N51t591p4YiT4uPQA) is written into the `href` of every
  `data-book-call` button on every page, and also set as `BOOKING_URL` at the top of
  `assets/js/main.js`. If it changes, update both. `BOOKING_EMBED_URL` in the same file
  is Google's `?gv=true` embed version, used for the calendar on the Contact page.
- **After changing any CSS or JS file**: bump the `?v=` number on the `<link>` and
  `<script>` tags in every page (it's the same on all of them, e.g. `?v=20261207`), so
  browsers fetch the new file instead of a cached old one.
- **Colours**: the CSS custom properties at the top of `assets/css/base.css` control
  the whole palette (navy header/hero/footer, white body). Use the variables rather
  than hex values in components.
- **Services**: each service is a `<section class="svc-block" id="...">` in
  `Pages/services.html`. The home page "What we do" cards link to those ids.
- **Case studies**: each project is an `<article class="card case" id="...">` in
  `Pages/work.html`. Unconfirmed details use `<span class="placeholder">` plus a
  `TODO` comment - search for `TODO` to find them all.
- **Our games**: one `<section class="game">` per game in `Pages/our-games.html`.
- **Company logos**: edit the `logos` array in `assets/js/logos-data.js`.
- **Legal pages**: `Pages/legal-notice.html` and `Pages/terms-and-conditions.html`
  still need real content before launch.

## Running locally

Use a local server rather than opening the files directly - the YouTube trailer on the
Our Games page won't play from `file://`:

```
python -m http.server
```

Then open `http://localhost:8000`.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In the repo's Settings -> Pages, set the source to the `main` branch (root).
3. If using the custom domain `galaticostudios.co.uk`, add a `CNAME` file to the
   repository root containing the domain name, and configure DNS as per
   [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
   Without a custom domain, the site will be served at
   `https://<org-or-username>.github.io/<repo-name>/`, and `robots.txt`/`sitemap.xml`
   should be updated to match.

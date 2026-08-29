# Avicen Health

Static website for Avicen Health — an NP-led primary care and medical aesthetics clinic in
Holland Landing, Ontario. Built for GitHub Pages.

## Stack

Plain HTML, one stylesheet, one small JavaScript file. No framework, no build step, no
dependencies. Open any `.html` file directly, or serve the folder:

```sh
python3 -m http.server 8000
```

## Structure

```
index.html               Home
about.html               Our story, values, what makes Avicen different
services.html            The six services in long form
patient-resources.html   FAQ, privacy guidance, clinic policies
contact.html             Booking, contact form, clinic information, FAQ
privacy.html             Privacy Policy
terms.html               Terms of Service
404.html                 Not found
fa/                      Farsi (fa-IR) mirror of all eight pages, RTL
assets/css/site.css      Design tokens, layout, components, motion
assets/css/rtl.css       Farsi type stack and directional mirroring
assets/js/site.js        Mobile nav, scroll reveal, mailto form
assets/img/              Logo, favicon, and the two hero photographs
assets/fonts/            Sahel (bundled, OFL) for the Farsi pages
```

## Languages

English is the default and lives at the root. Farsi lives under `/fa/` and mirrors every page
one-to-one. Each page links to its counterpart from the header, and the two are paired with
`hreflang` (`en-CA`, `fa`, `x-default`) so search engines treat them as one page in two locales.

`rtl.css` loads only on the Farsi pages, after `site.css`, and does two things: swaps the Latin
type stack for Sahel, and mirrors every directional rule — leading hairlines, the arrow glyph, the
mobile panel's slide direction, the hero photo's edge, and the FAQ chevron. `site.css` is never
modified for Farsi, so the English site cannot regress.

**Sahel** (Saber Rastikerdar, [SIL OFL 1.1](assets/fonts/Sahel-OFL.txt)) is bundled in
`assets/fonts/` rather than fetched from a CDN, so the Farsi pages make no third-party request at
all. It ships as a single variable file covering the 300–900 weight axis in 37 KB — less than a
third of what the three static weights would cost. Farsi has no serif/sans pairing to mirror the
English design, so hierarchy comes from weight instead: headings at 600, body at 400.

Latin runs inside Farsi text — the street address, phone, fax, email, Ontario statute citations,
and product names such as Accuro EMR — are wrapped in `.ltr` (`direction: ltr; unicode-bidi:
isolate`) so the bidi algorithm cannot reorder them.

## Notes

- **The contact form uses `mailto:`.** GitHub Pages serves static files only, so submitting the
  form opens a pre-filled message to `info@avicenhealth.ca` in the visitor's email client. To
  accept submissions server-side instead, point the form at a form service and replace the
  `data-mailto` handler in `assets/js/site.js`.
- **JavaScript is progressive enhancement.** With it disabled the site still reads, navigates,
  and opens its FAQ answers (native `<details>`).
- **Motion respects `prefers-reduced-motion`.** All animation is disabled when the visitor's
  system asks for reduced motion.
- Headings load Cormorant Garamond from Google Fonts; body text uses the system UI stack.
- **The Farsi copy has not been reviewed by a native speaker.** It should be checked before it is
  relied upon, particularly the Privacy Policy, Terms of Service, and the clinical descriptions.
  Statutory citations are deliberately left in English, as legal references.
- **Hero photographs** (`aesthetics.jpg`, `virtual-care.jpg`) are carried over from the previous
  site, where they were inlined as base64. They are stored as ordinary image files and applied as
  faded, masked backgrounds via the `hero-photo--*` classes — never behind the headline, so text
  contrast is unaffected.

## Technical SEO

- **Canonicals and hreflang.** Every indexable page declares a canonical plus three `hreflang`
  alternates (`en-CA`, `fa`, `x-default` → English). The 404 pages declare neither and carry
  `noindex, follow`.
- **`sitemap.xml`** lists all 14 indexable URLs with `lastmod`, `changefreq`, `priority`, and
  `xhtml:link` alternates on every entry, so each URL names its whole language set. The 404s are
  excluded and also disallowed in `robots.txt`.
- **Structured data** (20 JSON-LD blocks, all validated): `MedicalClinic` with address, hours,
  service list and area served on both home pages; `WebSite` referencing the clinic as publisher;
  `FAQPage` on the two pages that carry FAQs, in both locales; `BreadcrumbList` on every page
  below the home page. The FAQ schema is generated from the rendered `<details>` markup, so it
  cannot drift from what a visitor sees — a Google requirement.
- **Social cards.** `assets/img/og-image.jpg` is 1200×630 (`summary_large_image`), with
  dimensions and alt text declared. It replaced the 160px logo, which was below the minimum every
  platform accepts.
- **`site.webmanifest`** with theme colour and a 192px icon. Paths are relative, so the site works
  both at a domain root and under a GitHub Pages project subpath.
- Titles are ≤65 characters, descriptions 50–165, and every title and description is unique.

> **Before launch:** every canonical, `hreflang` and sitemap URL points at
> `https://www.avicenhealth.ca/`, which currently serves the old WordPress site. Until DNS is
> pointed at GitHub Pages, this site is telling search engines its content lives at a URL serving
> something else. Either complete the cutover, or rewrite those absolute URLs to the
> `github.io` address while it is a staging mirror.

## Deploying

Push to `main`, then in **Settings → Pages** set the source to branch `main`, folder `/ (root)`.
`.nojekyll` is present so files are served as-is.

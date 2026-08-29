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
assets/css/site.css      Design tokens, layout, components, motion
assets/js/site.js        Mobile nav, scroll reveal, mailto form
assets/img/              Logo, favicon, and the two hero photographs
```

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
- **Hero photographs** (`aesthetics.jpg`, `virtual-care.jpg`) are carried over from the previous
  site, where they were inlined as base64. They are stored as ordinary image files and applied as
  faded, masked backgrounds via the `hero-photo--*` classes — never behind the headline, so text
  contrast is unaffected.

## Deploying

Push to `main`, then in **Settings → Pages** set the source to branch `main`, folder `/ (root)`.
`.nojekyll` is present so files are served as-is.

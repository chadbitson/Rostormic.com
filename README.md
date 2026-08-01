# Rostormic.com

Landing page for Rostormic LLC. Static HTML, CSS and a few lines of JS. No
build step, no dependencies, no framework.

## What this page is for

It exists to answer one question, asked by one kind of reader: a manufacturer
who has received a request for quotation from a `@rostormic.com` address and
typed the domain into a browser to decide whether the sender is a real
business worth quoting.

That shapes every decision here:

- **Written to the manufacturer, not to a customer.** The "For manufacturers"
  section lists exactly what goes out with a request and exactly what is
  expected back. Demonstrating fluency in the quoting process is a stronger
  trust signal than any claim the page could make.
- **No social proof, because there is none yet.** No client logos, no
  testimonials, no case studies, no invented founding year. Suppliers
  cross-check company claims against public records, so a single fabricated
  credential would discard the whole inquiry.
- **Short.** A padded page is the tell that there is nothing behind it.
- **Fast and undemanding.** No cookie banner, no chat widget, no popups, no
  third-party requests at all.

## Local preview

```
python3 -m http.server 4321
```

Then open http://127.0.0.1:4321/.

## Deploying

Vercel serves this as a static site with no build configuration. `vercel.json`
sets long-lived immutable caching for the fonts plus a standard set of
security headers.

## Fonts

Archivo (variable, weight + width axes) and IBM Plex Mono, both self-hosted in
`assets/fonts/` as latin-subset woff2, ~112 KB total.

They are self-hosted rather than loaded from Google Fonts deliberately:
`fonts.googleapis.com` is unreliable in mainland China, where a large share of
this page's intended readers are. A blocked font request would leave the page
falling back to a generic system sans.

The wordmark uses the width axis at 123% and the body text at 100%, so one
file covers both roles.

## Design notes

The page is laid out as a drawing sheet. The wordmark is treated as a part
under measurement: two dimension rules with tick terminators, closed by
vertical extension lines that shrink-wrap to the wordmark's actual extremes.
That bracket is the only decorative move on the page; everything else is kept
quiet so it carries.

The process section is numbered because the order is real. Specification has
to precede quotation, quotation has to precede sampling. Numbering anything
else here would be decoration.

Background is a CAD-viewport charcoal with a single machine-yellow accent used
only for tick marks, section labels, step numbers and interactive states.

## Things to change before this goes live

- `AshleyStrom@rostormic.com` appears in four places in `index.html` (top bar,
  hero call to action, contact section, and the `mailto:` links). Confirm the
  mailbox exists and receives mail before publishing.
- `Rostormic LLC` appears in the hero meta row and the footer. Confirm it
  matches the exact registered legal name.
- If a physical address and a named contact are ever added, they belong in the
  hero meta row and the footer. Manufacturers specifically look for both, and
  their absence is the page's weakest point against supplier due diligence.

## Structure

```
index.html      the page
styles.css      tokens, layout, components, hero load sequence
main.js         keeps the footer year current; HTML carries a fallback
vercel.json     caching and security headers
robots.txt      allow all
sitemap.xml     single URL
assets/         favicon and self-hosted fonts
```

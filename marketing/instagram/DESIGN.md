# Dijivizit Instagram — art direction "Temas"

Built by `studio.mjs` from `lux.py --theme light` renders, the real app
screenshots in `public/landing/ui` and the lifestyle photos in
`public/landing/lifestyle`. `export.py` turns the output into posts and stories.

## Three directions considered

1. **Dark editorial luxury** (the previous series): black stone, serif display,
   gold hairlines. Moody, but every post read the same in the grid, the black
   card disappeared into black backgrounds and the feed felt heavy.
2. **Warm paper and serif**: the usual "premium" shorthand. It says nothing
   specific about this product and looks like every other boutique brand.
3. **Temas (chosen)**: a light, precise system built from what the product
   actually is — a card you touch to a phone. The touch (NFC arcs), the card's
   materials and the real screen do the talking.

## System

- **Ground**: Paper `#F3F2EE`, a neutral light that keeps black metal black and
  wood warm. Graphite `#17171A` is used for a few punctuating posts (statements,
  numbers, order) so the grid has rhythm.
- **Colour comes from the product**: each finish has a field colour sampled from
  its render (black `#1C1C1F`, silver `#C9CBCD`, gold `#C7A877`, walnut
  `#6E4632`, oak `#DCC8A6`). No invented brand colour. A deep brass `#9A7743`
  marks indices only.
- **Type**: Geist and Geist Mono, the typefaces of the site and the app, so an
  ad, the website and the card the customer opens look like one brand.
  Display 620 weight with tight tracking; the second line of each headline drops
  to grey for hierarchy instead of switching fonts. Mono for labels and indices.
- **Grid**: 1080 × 1350, 72 px margins, headline block from y 168, meta row at
  the top (category / post number), lock-up and `dijivizit.com` at the bottom.
- **Device**: the contactless arcs from the logo, drawn large as a thin line
  figure on type-only posts. The only decoration in the system.
- **Images**: products are rendered on transparent film with a shadow catcher,
  so cards sit on the paper or on their own colour field without a horizon.
  Phone screens show the real profile screenshot; screens that never existed
  (an invented lock screen and an invented "saved" toast) were removed.

## Layout families

Hero (product under headline), Material (colour field + card crossing it),
Collection index (edition numeral), Statement (type + arcs), Photo (lifestyle,
full bleed above, message below), Interface (real screenshot in a device
outline, numbered notes), FAQ, Spec table, Steps, Numbers, Contact, Order.

## Confirmed facts

- Every card has a backup QR on the back (confirmed by Görkem, 2026-10-26).
  Posts _qr-yedegi_ and _teknik_ say so in copy; the card renders stay as they
  are and are not changed to show the QR.

---

# Series 2 (posts 30–76) — art direction "Noir"

Chosen by Görkem on 2026-11-30: dark editorial luxury, no AI people photos,
product first, more considered typography. Replaces the ad set (a01–a57) for
every post not yet published.

- **Images**: `render/noir.py` (Blender) — product in the lower half, a soft
  halo on a dark back wall so black cards separate from the ground, and a
  camera-invisible reflector so gold reads gold and silver reads silver. One
  real photo (black card in hand) is used, graded down. App screens are the
  real screenshots in `public/landing/ui`, never invented ones.
- **Type**: Cormorant Garamond display (line two italic, champagne `#C9AB7F`),
  Inter Tight for body and tracked-caps labels.
- **Ground**: ink `#0B0A09`, paper `#EFE9DF`, mute `#A59D92`, hairlines at 16 %.
- **Frame**: 72 px margins; top bar (mark + DIJIVIZIT, eyebrow) and bottom bar
  (dijivizit.com, finish · price, N° xx / 76) on hairline rules, identical on
  every post so the grid reads as one issue.
- **Layouts**: cover (headline top, or left for tap shots, or bottom), detail
  (macro + spec rows), statement (type only), numeral (outlined 72 / 14 / 0),
  screen (real UI in a device with numbered notes), index (all finishes and
  prices), photo.
- **Stories**: the same page at 1080×1920; the post sits in the middle band,
  chrome moves to the safe edges.

Build: `python3 render/noir.py --out R --samples 64`, then
`node marketing/instagram/noir.mjs R OUT`, then copy `OUT/posts/*.png` and
`OUT/stories/*.png` to `public/ig/{posts,stories}/<id>.jpg`. Plan per post:
`marketing/instagram/noir/posts.json`.

## Update 2026-11-30 — "Pro" (replaces Noir before publishing)

Görkem found Noir too quiet. Posts 30–76 use `pro.mjs` instead: product cutouts
(`CUTOUT=1 python3 render/noir.py`) large on a finish-coloured glow, heavy
uppercase Geist headlines with a gradient second line, a ghost word behind the
product, price card, feature chips and a contact strip (web, phone, Instagram).
Plan: `pro/plan.py` → `pro/posts.json`.

# Design system — PORLA

Brand: **PORLA — Integrative Aesthetic Medicine**. Specialist: Sofia Mulladjanova.

Surface: `docs/index.html` (single-page consultation site, Persuade mode).
World: Tashkent metro station ceramics — glazed cobalt roundels, enamel plates,
signage lettering, a treatment route read as a line with named stations —
set on the soft sky-blue ground the client asked for.

## Colour

| Token | Value | Job |
|---|---|---|
| `--iliq-1 / 2 / 3` | `#FFFFFF` `#FFFFFF` `#FFFCF6` | the page ground: white, with one barely-there warm fall at the very bottom |
| `--qogoz` | `#FFFFFF` | every plate; on a white ground they are read by a `--chiziqcha` hairline plus a warm shadow, never by fill |
| `--oltin` | `#C08460` | rose gold from the logo: rails, dots, rules, plate top-borders |
| `--oltin-matn` | `#8F5A38` | gold as small text (5.3:1 on the ground) |
| `--oltin-tugma` | `#9A5E3A` | primary action; white text reaches 5.2:1 |
| `--oltin-chuqur` | `#7A4B2E` | action hover, shadow tint |
| `--oltin-yorug` | `#E4B490` | gold on the enamel bars (9:1 on `--emal`) |
| `--emal` | `#1C1917` | warm near-black: header, route bed, booking section, one plaque |
| `--siyoh` / `-2` / `-3` | `#1C1917` `#3D3733` `#6A5F57` | heading / body / secondary ink |

Colour strategy: **Committed** — the logo's rose gold carries the rails, the
action and every accent; the ground is white, so plates separate by hairline and
shadow; warm black anchors the route bed and the booking section, and the top
bar is white with a blurred backdrop. The earlier cobalt
palette was retired when the PORLA logo became the identity.

## Type

Self-hosted in `docs/fonts/` (Cyrillic + Latin subsets, `font-display: swap`).

- **Oswald** 400/500/600/700 — every plate, station name, headline, price and
  label, always uppercase with wide tracking. This is the signage voice.
- **Golos Text** 400/500/600 — all reading copy, both languages.
- Display scale: `clamp(34px, 6.2vw, 88px)`, line-height `.9`, tracking `-.012em`.
- Labels: 11–13px, tracking `.2em`–`.42em`, uppercase.
- Prices use `font-variant-numeric: tabular-nums`.

## Depth and shadow

- `--soya` `0 18px 48px -18px rgba(34,104,158,.30)` — plates lifting off the ground.
- `--soya-past` `0 10px 28px -14px rgba(34,104,158,.24)` — lighter plates.
- The medallion: `0 34px 70px -30px rgba(34,104,158,.42)` plus a white porcelain
  rim and a black keyline, both as inset rings.
- Every shadow carries an offset and a soft blur; no zero-offset halos.

## Components

Station furniture, not cards:

- **Medallion** (`.disk`) — the one monumental element per viewport. A round
  portrait with a white porcelain rim and a rose-gold keyline.
  Holds the portrait; shows a marked placeholder until `docs/rasm/sofia.jpg` exists.
- **Enamel plate** (`.emal`, `.lavha--qora`, `.yoz`) — black ground, white
  tracked caps.
- **Plaque** (`.lavha`) — white, 6px cobalt top rule, asymmetric widths (7/5/6/6
  of 12). Each ends in one plain fast-read line.
- **Route bed** (`.yol`) — black strip, cobalt rail, ring stations. In flow at
  the base of the first viewport on desktop; fixed to the bottom of the viewport
  below 900px, where it is also the site's navigation.
- **Line list** (`.xizmatlar`) — services as stations on a vertical cobalt line,
  on a white plate, price right-aligned in tabular numerals.
- **Interchange node** (`.tugun`) — two rings, the integrative method made literal.
- **Stamp** (`.muhr__belgi`) — the booking success state. State is a mark, not a hue.

- **Logo** — `rasm/logo.png` (black wordmark, warm grounds) and
  `rasm/logo-oq.png` (white wordmark, enamel bars), both trimmed to their ink.

Long copy is not shown by default: the four qualification plaques, all nine
service rows and the FAQ are native `<details>` blocks that open on click, so the
page reads as headings and prices until the visitor asks for more.

Refused throughout: same-size icon+heading+text card grids, kickers above
headings, gradient text, glass, coloured side borders, pill badges, emoji icons.

## Motion

Two moves, one grammar. **The line draws**: The route rail scales in from its left end on
load and the stations arrive in sequence; the service list's cobalt line extends
as it scrolls into view. **Blocks rise in**: every `.kel` element fades up 18px
with a 90ms stagger, driven by a scroll check (not an observer) so a jump to the
bottom still reveals everything it skipped. Plates lift 4px on hover; collapsible
blocks open with `grid-template-rows: 0fr → 1fr` and their `+` mark rotates into
a `−`. Exponential ease-out (`cubic-bezier(.16,1,.3,1)`) throughout, all of it
disabled under `prefers-reduced-motion: reduce`, and the reveal styles are scoped
to `html.js` so a no-JS visitor sees everything.

## Browser surfaces

Themed, not left to the browser: `::selection`, `caret-color`, custom
scrollbar (cobalt on `--marmar-chuqur`), `:focus-visible` rings (cobalt on light,
sky on the enamel bars), underline offset, tabular numerals.

## Bilingual rule

Uzbek and Russian are two colourways of one identity: same layout, same plates,
same weight. Every string carries `data-uz` and `data-ru`; the switch rewrites
text content, `placeholder` (via `data-uz-ph` / `data-ru-ph`), `html[lang]`, and
persists to `localStorage`. Nothing is a translated afterthought.

## Honest gaps

The portrait, phone, address, working hours, real prices, the Payme link and the
Apps Script endpoint are placeholders the owner fills (`TOLDIRISH.md`). No
testimonials, before/after photographs, certificate names or experience figures
appear anywhere — those must be real before they are claimed.

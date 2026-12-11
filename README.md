# Rantau UK — WEB '26 Hackathon Entry

A frontend-only, single-page landing site for **Rantau UK**, the fictional
Malaysian diaspora network from the WEB '26 challenge brief. Built from scratch
from `content.json` — all five required sections plus the optional extras,
with interactive features on top.

> **Demo content — fictional organisation.** The banner is fixed at the top of
> the page and the disclaimer repeats in the footer. Social links point to `#`,
> the venue is illustrated (no real map), and forms are mock-only.

## Page order

1. **Hero** — KL ↔ London night skyline (Petronas Towers, KL Tower and kampung
   roofs on one side; London Eye, Big Ben, Shard, Tower Bridge and a red
   telephone box on the other), glowing crescent & 14-point star, gradient
   headline, both hero CTAs
2. **Stats strip** — animated count-up key facts (1998 · 42 · 7 · 5,800+ · 100%)
   under a Jalur Gemilang bunting
3. **About** — story, name meaning, chapter chips, tagline card
4. **History** — 1998→2026 timeline, every milestone with real photography
5. **Vision & Mission** — statements, 4 commitments, 3 values (muhibbah,
   gotong-royong, hormat)
6. **Committee** — all 8 members with photo portraits, roles, hometowns, bios
   and quotes
7. **Festival Rantau 2027** — KUL→LHR boarding pass with perforated stub,
   barcode, days-to-go line and a **live flip-clock countdown**; stats; 5
   highlights; **photo gallery** (wide shot, satay, wau kites, Pasar Malam);
   day-by-day programme tabs; ticket tiers with demo checkout that issues a
   **personalised e-ticket**; **share row**
8. **Get involved** — mock join form (with confetti), volunteer/stall anchors,
   testimonials
9. **FAQ** — accordion with 5 demo Q&As
10. **Contact + footer** — full demo contact details and social handles

## Interactive features

- **Live countdown** — flip-clock style days : hours : minutes : seconds
  ticker to 12 June 2027 11:00 UK time, blinking colons and a popping
  seconds digit
- **Demo e-ticket** — completing the ticket modal generates a personalised
  pass (holder, ticket type, booking ref, seeded barcode) with a
  Print / save-as-PDF button
- **Share row** — copy-link to clipboard (✔ confirmation) plus demo
  WhatsApp / X buttons (no real accounts, per the brief)
- **Confetti** — 36 Jalur Gemilang-coloured particles burst on e-ticket
  generation and join-form success (CSS transforms only, skipped under
  `prefers-reduced-motion`)
- Scroll progress bar, back-to-top button, programme tabs with keyboard
  support, focus-trapped modal, validated mock forms with live success
  messages

## Features

- 100% static: plain HTML/CSS/JS, zero dependencies, no build step
- Fully responsive from 360px to desktop; hamburger nav below 900px
- All imagery optimised: history photos at 900px (80–150 KB), gallery photos
  at 1100px JPEG (124–191 KB), committee portraits at 360px (~20 KB each);
  total image weight ≈ 1.8 MB; inline SVG for logo, motifs, skyline and
  bunting
- Motion: count-up stats, scroll reveals, floating crescent, countdown pops,
  songket-pattern card borders, hover lifts — transform/opacity only, fully
  disabled under `prefers-reduced-motion`
- Accessible: skip link, semantic landmarks, ARIA tabs/dialog/timer with
  focus trapping, live-region form feedback, descriptive alt text on every
  photo, visible focus styles
- `node scripts/verify-content.js` proves every `content.json` item is present

## Files

```
index.html              the whole page
styles.css              design system + all components
main.js                 nav, countdown, tabs, modal, e-ticket, forms, confetti
favicon.svg             original Tube-roundel style logo (no official crests)
content.json            the challenge content (untouched)
img/hist-*.jpg          photo per history milestone (8 files)
img/fest-*.jpg          the four image_prompts as photos
img/{name}.jpg          committee portraits (8 files)
scripts/verify-content.js  content coverage checker
```

## Deploy

Static files — import the repo into Vercel (preset: **Other**, no build
command, output directory = root) or drag-and-drop the folder at
vercel.com/new. Pushes to `main` trigger an automatic redeploy.

## Local preview

```bash
npx http-server -p 8080
# then open http://localhost:8080
node scripts/verify-content.js   # check content coverage
```

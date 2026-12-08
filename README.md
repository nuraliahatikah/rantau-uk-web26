# Rantau UK — WEB '26 Hackathon Entry

A frontend-only, single-page landing site for **Rantau UK**, the fictional
Malaysian diaspora network from the WEB '26 challenge brief. Built from scratch
from `content.json` — all five required sections plus the optional extras.

> **Demo content — fictional organisation.** The banner is fixed at the top of
> the page and the disclaimer repeats in the footer. Social links point to `#`,
> the venue is illustrated (no real map), and forms are mock-only.

## Sections

1. **About** — story, name meaning, key-fact counters, 7 chapter chips
2. **History** — 1998→2026 timeline with year markers
3. **Vision & Mission** — statements, 4 commitments, 3 values
4. **Committee** — all 8 members with roles, hometowns, bios, quotes
5. **Festival Rantau 2027** — stats, 5 highlights, day-by-day programme tabs,
   ticket tiers, demo ticket checkout modal
6. **Get involved** — mock join form, volunteer/stall anchors, testimonials,
   full contact + footer

## Features

- 100% static: plain HTML/CSS/JS, zero dependencies, no build step
- Responsive from 360px to desktop; hamburger nav below 900px
- Animated count-up stats, scroll reveals, floating wau kite (all
  transform/opacity only, disabled under `prefers-reduced-motion`)
- Accessible: skip link, semantic landmarks, ARIA tabs/dialog with focus
  trapping, live-region form feedback, visible focus styles
- `node scripts/verify-content.js` proves every `content.json` item is present

## Deploy

Static files — import the repo into Vercel (preset: **Other**, no build
command, output directory = root) or drag-and-drop the folder at
vercel.com/new.

## Local preview

```bash
npx http-server -p 8080
# then open http://localhost:8080
```

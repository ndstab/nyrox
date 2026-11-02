# Nyrox landing page revamp — robotics models & world models

Date: 2026-11-02

## Intent

Reposition the Nyrox landing page from "AI agency that ships" to a company that
trains robotics foundation models (vision-language-action policies) and world
models (learned simulators for prediction and planning). Visual direction is
borrowed from the Standard Bots marketing site (the `standardbotsv2` Webflow
showcase): industrial, editorial, high contrast.

## Visual system (lifted from the template)

- Palette: near-black panels, warm off-white paper (`#FEFCF8`), one electric
  blue accent (`#1B32FF`), light grey surfaces (`#ECECEC`), ink `#1E1E1E`.
- Type: a geometric grotesk at medium weight for display (Geist stands in for
  Neue Montreal), monospace uppercase eyebrows and labels (Geist Mono).
- Rhythm: full-bleed dark hero, then alternating cream content sections and
  black "statement bands" with one big sentence each.
- Signature components: numbered section rail with a sticky mono tab bar,
  "info card" with label/value rows and a full-width blue button with an
  outward arrow, spec cards (three columns, label/value rows, blue + grey
  buttons), a text marquee, a dark CTA, a black multi-column footer.

## Page structure

1. Nav: black bar, wordmark left, links + CTA right, hamburger sheet on mobile.
2. Hero: dark, generated "rollout" visual (no stock photography), headline,
   mono caption (model / task / sequence id), one pill button.
3. Mission statement band.
4. "What we train" rail: 01 Robot policies, 02 World models, 03 Data engine,
   04 Simulation & synthetic data, 05 Evaluation, 06 On-robot deployment. Each
   has a headline, body, info card (why it matters / modalities), CTA.
5. Problem statement band.
6. World models feature section (media + copy, two buttons).
7. Stack / pipeline section (data → training → eval → deploy).
8. Offerings spec cards: Policy training, World model training, Full stack.
9. Solution statement band.
10. Hardware-agnostic section + embodiment marquee.
11. CTA.
12. Footer.

## Constraints and calls made by the builder

- No real photography or logos exist; every visual is procedural SVG/CSS so
  nothing is fabricated. Marquee lists embodiments, not partner companies.
- No pricing, no invented benchmark numbers, no fake customer names. Timelines
  on spec cards are deliberately qualitative.
- Contact address stays `hello@nyrox.dev` as a placeholder (comment in code).
- Stack stays Next.js app router + Tailwind v4 + CSS tokens. Instrument Serif
  is dropped; Geist + Geist Mono remain.

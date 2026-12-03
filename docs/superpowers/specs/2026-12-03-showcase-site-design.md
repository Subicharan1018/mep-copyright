# Showcase site — design

Date: 2026-12-03. Status: approved by the user ("fix all 22 fixes and start the project").

## Intent
A hosted showcase for the copyrighted product **Autonomous MEP AI Takeoff & Copilot Studio** (Team Winter Wolfs, Kongu Engineering College; winner, CTD 2026 AI/ML Hackathon). Industry readers first, academic/copyright readers second. Action: watch the demo, then contact the inventors. Same information as indesicards.kongu.edu, none of its look.

## Goals / non-goals / anti-goals
- Goals: show the product working on real drawings; every number scoped; authorship and registration first-class; fast static hosting on a kongu.edu subdomain.
- Non-goals: a live connection to the ngrok app; a CMS; analytics.
- Anti-goals: generic AI-startup look; invented numbers, people or quotes; pipes that look toy-like.

## Constraints
- Static files only (college web server). Vite + React + TypeScript, single page, `#anchor` navigation, `base: './'` so it works from any sub-path.
- Fonts self-hosted (Archivo variable with width axis, JetBrains Mono). GSAP bundled, not from a CDN.
- Data snapshotted from the app API into `src/data/*.json`; images in `public/img`.
- Quote rules in PRODUCT.md. Pending slots: demo video, inventors, registration number, domain.

## Approaches considered
1. **Vite + React SPA (chosen)** — plain static output, simplest for a college server.
2. Next.js static export — heavier, no benefit without a Node host.
3. Astro + React islands — fine, but the user asked for React.

## Visual world (decided)
"Pipe Marker Run" (DESIGN.md), revised after the Impeccable critique of 2026-12-03:
- Pipes are galvanized steel (greys derived from the ink family), with one shared SVG shading ramp and a soft contact shadow. Blue is reserved for marker bands, traced runs and figures.
- Diameter schedule: main `--od-main` (hero), riser `--od-riser`, branch `--od-branch`; main > riser > branch.
- Real fittings as exact SVG geometry: reducing tee, socket tees, couplings, wall straps, clevis hangers, end caps, long-radius elbow, flanges, side-view gate valve with a yellow ID tag on a chain.
- Hero: steel main with a wrapped blue marker band and arrow tab; reducing tee into the riser; a flanged drop into the traced drawing.
- Section headings: thin steel branch from the riser with the blue marker plate hung below it (ASME small-pipe tag). Valves only where a section has an action (Demo, Contact).
- Flow motion lives in the traced runs inside the drawings (dash travel), with a Pause/Play control; no arrows printed along pipes.
- The rest of the mockup is kept: meter registers, valve-tag buttons, sheet frames, leader pins, tally, compare slider, Copilot transcript, evidence ledger, award photos.

## The 22 critique fixes (all in scope)
F1 steel material · F2 wrapped hero band · F3 no chevrons, flow in drawings · F4 gate valves on branches with ID tag · F5 diameter order, reducer, no crossing · F6 SVG tees · F7 couplings, straps, hangers, end caps · F8 diameter schedule + hung tags · F9 contact shadows · F10 flanged drop into the drawing · F11 SVG elbow + flanged BOQ outlet · F12 brand mark without pipe stub · F13 honest demo slot · F14 denser, crisper hero drawing · F15 varied section heads · F16 screen-reader separator in band headings · F17 consistent station icons · F18 tighter problem section · F19 inventors slot frame · F20 shorter phone hero copy · F21 Pause/Play flow control · F22 consistent header rule. Plus detector items: ghost-digit and video-label contrast, h1 size, note measure, mobile tag padding, stragglers.

## Left to the builder
Exact coupling/strap spacing, valve dimensions within the ratios in the critique, component boundaries.

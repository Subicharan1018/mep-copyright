---
name: Autonomous MEP AI Takeoff & Copilot Studio
description: Showcase site drawn as one galvanized plumbing line; the pipe is the product's data path from PDF to bill of quantities.
colors:
  paper: "#F3F0E8"
  paper-2: "#E9E5DA"
  paper-3: "#DCD6C8"
  sheet-white: "#FBFAF6"
  ink: "#15181D"
  ink-2: "#464B53"
  ink-3: "#5C6068"
  steel-rim: "#4B5158"
  steel-spec: "#EEF0F1"
  steel-lit: "#C4C9CD"
  steel-mid: "#969CA2"
  steel-body: "#767C83"
  steel-core: "#5A6067"
  steel-bounce: "#6E747B"
  pipe-blue: "#1D5FD6"
  blue-deep: "#123F95"
  blue-edge: "#0F3478"
  flow-dash: "#CFE0FF"
  valve-yellow: "#F2C230"
  valve-yellow-hover: "#F7D25A"
  register-cell: "#0B0D10"
  register-unlit: "#6A6F77"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(46px, 5.4vw, 82px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  legend:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(20px, 1.9vw, 28px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.05em"
    fontVariation: "'wdth' 66"
  legend-hero:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(15px, 1.4vw, 21px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 66"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0em"
    fontVariation: "'wdth' 72"
  statement:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(20px, 1.6vw, 24px)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 75"
  measure:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(34px, 3.4vw, 52px)"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "'tnum' 1"
  measure-sm:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
  fitting: "1px"
  cell: "2px"
  housing: "4px"
spacing:
  rail: "clamp(18px, 3.4vw, 56px)"
  od-main: "clamp(30px, 2.8vw, 42px)"
  od-riser: "clamp(10px, .85vw, 14px)"
  od-branch: "clamp(8px, .65vw, 10px)"
  gutter: "clamp(20px, 5vw, 96px)"
  content: "calc(var(--rail) + var(--od-riser) + var(--gut))"
  section-top: "clamp(48px, 5vw, 80px)"
  head-gap: "clamp(30px, 3.6vw, 48px)"
  sm: "14px"
  md: "22px"
  lg: "28px"
components:
  valve-tag:
    backgroundColor: "{colors.valve-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 54px 0 24px"
    height: "58px"
  valve-tag-hover:
    backgroundColor: "{colors.valve-yellow-hover}"
  valve-tag-small:
    backgroundColor: "{colors.valve-yellow}"
    textColor: "{colors.ink}"
    padding: "0 44px 0 16px"
    height: "40px"
  marker-band:
    backgroundColor: "{colors.pipe-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.legend-hero}"
    rounded: "{rounded.none}"
    padding: "0 0.8em"
    height: "calc(var(--od-main) + 6px)"
  section-plate:
    backgroundColor: "{colors.pipe-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.legend}"
    rounded: "{rounded.none}"
    padding: "0.42em 0.8em"
  nav-band:
    backgroundColor: "{colors.pipe-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 10px"
    height: "26px"
  flow-toggle:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 10px"
    height: "30px"
  leader-pin:
    backgroundColor: "{colors.pipe-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.measure-sm}"
    padding: "0 10px"
    height: "30px"
  leader-pin-count:
    backgroundColor: "{colors.valve-yellow}"
    textColor: "{colors.ink}"
  meter-register:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.housing}"
    padding: "6px"
  sheet-frame:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  input-field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  tool-call-chip:
    textColor: "{colors.pipe-blue}"
    typography: "{typography.measure-sm}"
    padding: "8px 12px"
---

# Design System: Autonomous MEP AI Takeoff & Copilot Studio

## Overview

**Creative North Star: "Pipe Marker Run"**

The page is one installed plumbing line in galvanized steel. A full-bleed main crosses the hero wearing a blue marker band; a reducing tee drops a thinner riser down the left of the whole document, held by couplings and wall straps; every section tees off that riser as a thin branch carried on a clevis hanger and closed with an end cap; and the line leaves through a long-radius elbow into a flanged "BOQ out" outlet above the footer. The pipe is the product's data path (PDF, triage, symbols, pipes, Copilot, BOQ), but the pipe itself is plain steel: identification lives on the blue marker band and the blue plates hung beneath each branch, the way a real installation is labelled. The world's vocabulary comes from pipe identification marking and the estimator's drawing table: paper ground, ink linework, condensed uppercase legends, yellow valve tags, meter registers with unlit zeros, and leader-line pins attached to measured geometry.

Density is that of a working drawing sheet: real plumbing plans with their traced runs, a symbol sheet with every detection boxed, ruled ledgers instead of stat tiles. Nothing is ornament for its own sake; every fitting (reducing tee, socket tee and hub, coupling, wall strap, clevis hanger, end cap, elbow, flange, gate valve) is drawn as real geometry in the right place on the line, and every number sits in a register, a ledger cell or a pin. Motion has one grammar: flow (dashes travel along traced runs inside the drawings, pausable), fill (runs draw in) and register roll (digits turn to the measured total).

This file is the source for the Vite + React build in `site/src`. Tokens map to custom properties on `:root` in `styles/tokens.css` (`--paper`, `--ink`, `--steel-*`, `--blue`, `--blue-deep`, `--blue-edge`, `--tag`, `--od-main`, `--od-riser`, `--od-branch`, `--rail`, `--gut`, `--content`); pipe rules live in `styles/pipes.css`; the fittings are React components in `components/Pipes.tsx` (`Head`, `GateValve`, `Hanger`, `Elbow`, `Legend`, `PipeDefs`), the register in `components/Register.tsx`, and the drawings with traced runs, flow dashes and pins in `components/Sheets.tsx`. Change the system here first, then in those files.

**Key Characteristics:**
- One continuous galvanized line owns the page; sections hang off the riser as branches.
- The pipe is steel; blue is identification (bands and plates) and measurement (traced runs, figures); yellow is a valve or a count.
- Diameter schedule: main thicker than riser, riser thicker than branch.
- Condensed uppercase legends on bands, plates and labels; sentence-case prose; mono only for measurements.
- Flat paper, square corners, 2px ink frames; volume only on pipe, fittings and hung plates.

## Colors

A drafting-table palette: warm paper and cool ink, a steel family mixed from the ink greys, one saturated identification blue and one safety yellow kept rare.

### Primary
- **Marker Blue** (pipe-blue): marker bands and plates (through the band gradient), nav bands, leader pins, traced runs on the drawings (5px, 6px in the compare viewer), and measured figures (ledger results, Copilot answers, readouts, step numbers, the tool-call chip).
- **Band Shadow / Band Edge** (blue-deep, blue-edge): only inside the band gradient and as the 1px edge on bands, plates, pins and the brand swatch. Never a flat fill.
- **Flow Dash** (flow-dash): the travelling dashes on traced runs. Nowhere else.

### Secondary
- **Valve Yellow** (valve-yellow): valve tags (calls to action and the hung award tag), the ID tag chained to each gate valve, detected-symbol boxes and tally swatches, count pins, and the focus halo. Hover lightens to **Valve Yellow Lit** (valve-yellow-hover).

### Neutral
- **Drafting Paper** (paper): page ground; legend text on blue.
- **Paper Shade / Paper Rule** (paper-2, paper-3): footer ground, row hover and the set-aside tray (paper-2); hairline row rules, header rule and inner dividers (paper-3).
- **Sheet White** (sheet-white): the face of anything that is a drawing or document: plan frames, the symbol sheet, the compare viewer, the Copilot transcript, form fields.
- **Ink** (ink): text, 2px frames, leader lines, valve-tag outlines, the register housing, user questions in the transcript.
- **Ink Soft / Ink Faint** (ink-2, ink-3): secondary prose and labels, plate hooks and hanger drops (ink-2); sources, history lines, placeholders, the flow toggle border and the tray outline (ink-3).
- **Galvanized Steel** (steel-rim, steel-spec, steel-lit, steel-mid, steel-body, steel-core, steel-bounce): the pipe. These are greys from the ink family, no new hue, and they appear only as stops of the one shading ramp, plus steel-rim for strap bands, hanger rods and flange bolts.
- **Register Cell / Unlit Digit** (register-cell, register-unlit): meter register internals only; leading zeros are drawn unlit, the last cell is paper with ink digits.

### Named Rules
**The Galvanized Rule.** Every pipe and fitting is steel shaded with the one ramp (`--steel-h` across horizontal runs, `--steel-v` across vertical ones; the darker `--steel-h-dark` / `--steel-v-dark` for fittings: tees, hubs, couplings, caps, flanges). No pipe is ever blue, and no second shading ramp is introduced.

**The Blue Plate Rule.** Blue appears only on marker bands and plates, traced runs and measured figures. If an element is neither identifying a line nor carrying a measurement, it is not blue.

**The Valve Rule.** Yellow is either an action (a valve tag you pull, a valve on a section that has an action) or a count mark. If it is neither, it is not yellow.

## Typography

**Display Font:** Archivo variable (weight 100–900, width 62–125%), with system-ui fallback
**Body Font:** Archivo at normal width
**Label/Mono Font:** JetBrains Mono, for measurements only

**Character:** One family stretched across two voices: Archivo compressed to 66–75% width and set heavy for legends and headlines, the way stencilled pipe markers read; the same face at normal width for calm explanatory prose. JetBrains Mono with tabular figures is the instrument readout.

### Hierarchy
- **Display** (800, 72% width, clamp(46px, 5.4vw, 82px), 0.95): the single h1; 44px at phone width.
- **Legend** (800, 66% width, clamp(20px, 1.9vw, 28px), 1.05, 0.05em, uppercase): section plates; major sections (Level 3, Evidence) step up to clamp(22px, 2.2vw, 32px). 18px (19px major) under 600px.
- **Legend Hero** (800, 66% width, clamp(15px, 1.4vw, 21px), 0.07em, uppercase): the marker band on the hero main; 13px at phone width.
- **Valve legend** (800, 72% width, 20px, 0.04em, uppercase): valve-tag text; 18px on phones, 14px on the award tag.
- **Headline** (800, 72% width, 30px, 0.95): how-to-use step titles, contact name, cheque caption.
- **Title** (800, 72% width, 22px): station titles along the flow branch; inventor names (21px, 75% width).
- **Statement** (400, clamp(20px, 1.6vw, 24px), 1.4, max 40ch): the one plain-language claim per section, in ink.
- **Body** (400, 17px / 16px under 900px, 1.55, max 62ch): explanatory prose in ink-2; 15px for station and step copy.
- **Label** (700, 75% width, 13px, 0.08em, uppercase): table heads, form labels, definition terms, sheet IDs, register captions (14px), nav bands.
- **Measure** (JetBrains Mono 500, tabular): Copilot answers (clamp(34px, 3.4vw, 52px)), ledger results (30px), register digits (72% of cell height), pins (700, 13px), valve ID tags (600).

### Named Rules
**The Legend Rule.** Uppercase condensed type belongs to bands, plates, tags and labels, things that would be stencilled or printed on a fitting. Headlines inside sections and all prose stay sentence case.

**The Mono Is a Meter Rule.** JetBrains Mono appears only where a quantity or identifier is read: feet, counts, percentages, timings, tool names, valve IDs. Never for decoration or code-flavoured texture.

## Layout

The page hangs off a left-hand riser. Its position is **rail** (viewport edge to riser, clamp(18px, 3.4vw, 56px)); its diameter is **od-riser**; **gutter** (clamp(20px, 5vw, 96px)) separates it from copy. Their sum, **content**, is the left inset of every section, the hero, the header and the footer, so all copy aligns just right of the riser. The right inset is one gutter.

**Diameter schedule.** Three outside diameters, always in this order: **od-main** (clamp(30px, 2.8vw, 42px)) for the hero main; **od-riser** (clamp(10px, .85vw, 14px)) for the riser, the hero drop and the outlet run; **od-branch** (clamp(8px, .65vw, 10px)) for section branches, the flow-stations line and the sheet manifold. A reducing fitting always sits where a size changes.

The riser runs from the centre of the hero main to the outlet elbow, measured in React (`useRiser`). Couplings are placed every 640px from 420px and wall straps every 640px from 740px, each kept clear of section tees.

Each section ("run") opens with a section-top pad (clamp(48px, 5vw, 80px)), then the head: a socket tee on the riser with a hub, a branch at 30px down (22px under 600px) running to half a gutter past the content edge and closed with an end cap, a clevis hanger at 82% of its length, a gate valve near its end only on sections with an action, and the blue plate hung below on two hooks at the content inset. Content follows after head-gap (clamp(30px, 3.6vw, 48px)).

The hero fills the first viewport (100svh minus the 62px sticky header): the register and the hung award tag sit above a full-bleed main pipe carrying the marker band; the copy sits below at left; at right a flanged drop leaves the main through a reducing cone and lands on the plan frame at a 5px ink notch.

Grids are asymmetric two-column splits on minmax(0, n fr) tracks (5/6 hero, 4/7 symbols, 7/4 Copilot and award, 5/6 contact) with the gutter as column gap. Repeating sets are ruled columns, not cards: 7 stations on one branch, 7 sheet thumbnails hanging from a manifold on 1.5px drops, 4 steps and 4 inventors separated by paper-3 hairlines under a 2px ink top rule.

Responsive: at 1100px stations go to 4 columns and lose their branch; at 900px everything single-columns, base size drops to 16px, nav collapses to the Contact band, the hero drop and notch disappear and the ledger becomes stacked rows; at 600px plates shrink and wrap, wall straps are hidden, stations become a list on a vertical steel branch with the icon in a 74px left column, and sheets go to 3 columns. Scroll padding is 76px.

### Named Rules
**The Rail Rule.** Every section tees off the riser and starts at the content inset. Nothing floats free of the line.

**The Schedule Rule.** Main is thicker than riser, riser thicker than branch (`--od-main` > `--od-riser` > `--od-branch`). Never draw a pipe at an unscheduled diameter.

## Elevation & Depth

Paper, frames, tables and tags are flat. Volume exists only where something is physically installed: pipes and fittings carry the steel shading ramp plus one soft contact shadow cast down and away from the wall, scaled to the pipe's own diameter (offset about 0.35 OD, blur about 0.45 OD, ink at 14–18%; SVG fittings use the matching `f-contact` drop-shadow filter). Fittings add a 1px inset steel-rim edge. The blue marker band and plates are cloth-and-plastic identification and cast the same soft ink shadow beneath them. The sticky header is paper at 95% with a 6px backdrop blur and a paper-3 bottom rule. The only other box-shadows are state rings: the yellow focus halo and the yellow input focus ring.

### Shadow Vocabulary
- **Contact shadow, horizontal** (`box-shadow: 0 calc(OD*.35) calc(OD*.45) rgba(21,24,29,.16)`): under horizontal runs; .18 on fittings and the marker band.
- **Contact shadow, vertical** (`box-shadow: calc(OD*.3) calc(OD*.15) calc(OD*.45) rgba(21,24,29,.14)`): beside the riser and drops; .18 on fittings.
- **Plate shadow** (`box-shadow: 0 8px 12px -6px rgba(21,24,29,.28)`): under a hung section plate.
- **Focus halo** (`outline: 3px solid ink; outline-offset: 3px; box-shadow: 0 0 0 6px valve-yellow`): global focus-visible.

### Named Rules
**The Installed Things Rule.** Depth belongs to what is installed on the wall (pipes, fittings, bands, plates) and is always the one steel ramp plus the one contact shadow. Panels, frames, tags and cards stay flat.

## Shapes

Square corners throughout (0px): frames, bands, plates, tags, inputs, pins, tables. Exceptions are functional fittings: couplings, tees and hubs (1px), the meter register housing (4px) and its cells (2px), end caps (a half-round end), the long-radius elbow (concentric arcs at radius 1.5 OD, giving true torus shading), and true circles for valve-tag eyelets, strap screws, the tool-call dot and the valve ID tag eyelet. The valve tag is the cut silhouette for actions: a rectangle with a 22px arrow point and a paper eyelet ringed in ink. The hero marker band ends in a matching arrow tab that shows the flow direction. Plates hang on two 7×13px ink-2 hooks. Frames are 2px ink; thumbnails 1.5px. Leader lines are 1.5px ink, 18px long. Station icons are SVG geometry with 2.5px ink strokes.

## Components

### Buttons
Tactile and literal: an action is a valve tag you pull.
- **Shape:** the valve-tag silhouette (square left end, 22px arrow point right, paper eyelet 30px in from the point), 2px ink border, 58px tall (54px on phones), 40px for the small award tag.
- **Primary:** valve yellow with ink legend text, 0 54px 0 24px padding, optional 16px leading SVG glyph.
- **Hover / Focus:** hover lifts to valve-yellow-hover over 200ms; press scales to 0.97 over 160ms on the ease-out curve; focus is the global ink outline plus yellow halo.
- **Text link (secondary action):** Archivo 700 at 80% width, 17px, underline offset 0.3em, thickening to 3px on hover.
- **Flow toggle:** a square 30px label-type button in the header with a 1.5px ink-3 border and a 10px pause or play glyph ("Pause flow" / "Play flow", "Pause" / "Play" on phones; aria-pressed). It pauses every flow dash; it starts paused under reduced motion.

### Chips
- **Tool-call chip:** 1.5px blue border, blue mono text, an 8px blue dot; names the tool and latency behind an answer.

### Cards / Containers
There are no cards. Containers are drawing frames.
- **Sheet frame:** sheet-white face, 2px ink border, 0px corners, an ink sheet-ID tab in a corner in label type. Drawings inside are dimmed (0.6–0.9 opacity) so traced runs and boxes read on top.
- **Transcript:** sheet-white, 2px ink frame, padding clamp(20px, 2.6vw, 36px); questions are ink blocks right-aligned, answers lead with a blue Measure figure and a hairline table.

### Inputs / Fields
- **Style:** sheet-white, 2px ink border, square, 12px 14px padding, body type; labels sit above in label type.
- **Focus:** native outline removed and replaced by a 4px valve-yellow ring (160ms ease-out).

### Navigation
- **Style:** nav links are small marker bands (26px, band gradient, 1px blue-edge, label type in paper); hover darkens the band (brightness 0.82, 180ms). The brand mark is a 14px band swatch beside the condensed uppercase product name. Under 900px only Contact remains.

### Hero Main and Marker Band (signature)
The full-bleed main at od-main in steel, with a reducing tee (dark collar and a cone narrowing to od-riser) where the riser leaves it. The marker band wraps the pipe (3px proud above and below) in the band gradient with a 1px blue-edge start, carries the legend ("Domestic cold water" then a drawn 40×20 legend arrow then "1/8" = 1'-0"") and ends in an arrow tab pointing downstream.

### Section Head and Plate (signature)
`Head` in `Pipes.tsx`: socket tee and hub on the riser, od-branch steel branch, end cap, clevis hanger, and the h2 as a blue plate hung below on two hooks. The plate holds name, drawn arrow and detail ("Level 1 → every symbol counted"). Major sections use the larger legend.

### Gate Valve (signature)
`GateValve`: a side-view gate valve on the branch (flanged body, bonnet, stem and handwheel in steel with the contact filter) and a yellow ID tag (V-1, V-2) on a dashed chain. It appears only on sections that hold an action: the Demo and Contact.

### Riser Fittings
Couplings (dark steel collars with two ring lines) and wall straps (steel-rim band with paper screw heads) along the riser; a long-radius elbow, run, flange and a hung "BOQ out" plate at the outlet.

### Meter Register (signature)
Fixed-slot numeric display: an ink housing (4px radius, 6px padding, 4px cell gap) holding register-cell digit wheels; leading zeros unlit, last cell paper. Digits roll to value (translateY per digit). Paired with a label caption whose first line is ink. Large in the hero (cells clamp(50px, 5vw, 76px) tall), small (54px) inline.

### Leader Pin (signature)
A band-gradient tag (30px, 1px blue-edge, mono 700 13px) floated above a point on the drawing with an 18px ink leader down to it. Shows size and length of a run on hover; the yellow variant with an ink edge marks a counted symbol.

### Traced Runs and Flow
Traced runs are blue polylines (5px, round caps and joins) over the dimmed drawing; on the hero they draw in with the register roll. Runs longer than 9 ft carry a flow layer: flow-dash strokes 2.4px wide, dash 10 gap 34, travelling 44 units per 1.8s linear loop. The Flow toggle pauses them (`html.still`); reduced motion stops them.

### Ledger
Ruled evidence table: label-type head over a 2px ink rule, paper-3 row rules, measure name in 85%-width bold, result in 30px blue mono, scope in ink-2 with a mono history line. Stacks to blocks under 900px.

## Do's and Don'ts

### Do:
- **Do** draw every pipe and fitting in galvanized steel with the one shading ramp (`--steel-h` / `--steel-v`, `--steel-*-dark` for fittings) and the one soft contact shadow scaled to its OD.
- **Do** keep the diameter schedule: `--od-main` > `--od-riser` > `--od-branch`, with a reducing fitting wherever the size changes.
- **Do** open every section with `Head`: socket tee and hub on the riser, a branch on a clevis hanger closed by an end cap, and a blue plate hung on two hooks at the content inset.
- **Do** put a gate valve with its yellow ID tag only on a section that holds an action (Demo, Contact).
- **Do** put every number in a meter register, a ledger row or a leader pin attached to the geometry it measures, set in JetBrains Mono with tabular figures.
- **Do** show flow as dashes travelling along traced runs inside the drawings, always with the Pause/Play control, and show final states under reduced motion.

### Don't:
- **Don't** make a pipe blue, add a second steel ramp, or tint steel with a new hue; the greys come from the ink family.
- **Don't** use blue for anything that is not a marker band or plate, a traced run or a measured figure.
- **Don't** print arrows or chevrons along pipes; direction is shown by the marker band's arrow tab and by flow dashes on the traced runs.
- **Don't** add paper gaps to bands, plates or pins; that treatment is retired.
- **Don't** put drop shadows, rounded corners or panel fills on cards, frames or tags; depth belongs only to installed things.
- **Don't** make an action blue or a band yellow: actions are yellow valve tags, legends are blue bands.
- **Don't** build feature-card grids or stat-tile rows; repeating content is ruled columns hung off a pipe.
- **Don't** use uppercase condensed type for prose or for in-section headings; it is reserved for bands, plates, tags and labels.
- **Don't** use mono type for anything that is not a measurement, an identifier or a tool name.
- **Don't** draw icons as font glyphs; fittings and icons are SVG geometry.

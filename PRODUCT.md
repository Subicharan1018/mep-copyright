# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React (TypeScript), built to static files and hosted on a Kongu Engineering College subdomain (`xxxx.kongu.edu`, final name pending). The user chose React; Vite was recommended over Next.js static export because a college web server serves plain files with no Node runtime. Single page with `#section` anchors, so no server rewrite rules are needed. GSAP for orchestrated motion.

## Users

Primary: industry readers — MEP contractors, estimators, construction-technology people — deciding whether the product is real and useful. Secondary, fully served: academic and institutional visitors (college, juries, copyright reviewers) checking the registered work, its inventors, its methodology and its award.

## Product Purpose

The site showcases **Autonomous MEP AI Takeoff & Copilot Studio**, a copyrighted software product by team **Winter Wolfs** (Kongu Engineering College) that won the **CTD 2026 AI/ML Hackathon** (Construction Technology Day 2026, CTAI; ₹1,00,000 prize). Success: a visitor watches the demo video, then contacts the inventors.

## Positioning

Estimators count symbols and measure ducts and pipes on MEP drawings by hand; it takes days per drawing set and is error-prone (source: repo docs/00_EXECUTIVE_SUMMARY.md, "The problem"). This product takes a PDF blueprint set and in one pass: triages out notes/schedule pages, counts 22 MEP symbol classes with a tiled YOLO detector, measures pipe and duct runs from the PDF's own CAD vectors (not pixels) using the drawing scale, stores everything in one database, and lets a grounded Copilot answer quantity and cost questions where every number comes from a tool call. Exports BOQ to Excel/CSV/JSON and IFC4.

## Operating Context

Construction drawing sets (sheet numbers, title blocks, legends, schedules, scale notations like 1/8" = 1'-0"), bills of quantities, RSMeans unit costs, Revit/IFC. Plumbing is the showcase discipline: `plumbing.pdf` (7 sheets; sheet 1 is notes and is skipped by triage) measured 18,209 ft of Domestic Cold Water across 16,871 runs.

## Capabilities and Constraints

- Level 1: 22-class symbol detection; GM YOLOv8m default.
- Level 2: vector-native linear measurement, stroke rule + LightGBM rescue, centerline collapse, title-block scale parsing.
- Level 3: FastMCP tool server (15 tools) + LangGraph ReAct agent, guardrail, groundedness check, provider failover; remote `/mcp` endpoint.
- Numbers that may be quoted (docs 00, 27 §6): Level 1 **84.11 %** takeoff accuracy on 6 frozen held-out sheets (95 % CI 73.3–92.9), up from a 44.18 % baseline; Level 2 length-F1 **0.929** leave-one-project-out over 44 sheets, 0 sheets near 0 % (stroke rule alone: 9), 95.7 % on 9 locked sheets; Level 3 **46/46** golden-set questions.
- Never quote: 99.5 %, 81.11 %, mAP ≈ 0.97–0.99, "93 % spatial F1 across 45 sheets", 24 % footage parity. No footage (LF) ground truth exists: claim detection quality, not footage accuracy.
- Live app runs behind an ngrok tunnel that changes; the site must not depend on it (data is snapshotted).

## Brand Commitments

- Product name: Autonomous MEP AI Takeoff & Copilot Studio. Team: Winter Wolfs. Institution: Kongu Engineering College.
- Footer carries the copyright notice with registration number in the form `© copyright <year>. registered (L-xxxxx/<year>)` (number pending from user).
- Information structure mirrors the college's other registered-work site (indesicards.kongu.edu): hero with motive and actions, methodology steps, how-to-use steps, design/technical details, gallery, inventors (name, designation, department, college), achievements, about, contact (lead inventor email and phone, plus a form), copyright footer. Content only; its look is not a reference.
- The user approved the colour of the first mockup (paper ground, ink, pipe blue) and rejected its overall feel as generic.

## Evidence on Hand

- Award photos (CTD 2026 stage with cheque "AI/ML Hackathon Winner, One Lakh Rupees Only", CTAI; audience shot; college presentation with cheque dated 8 October 2026): `assets/award/`.
- Real plumbing sheet renders and traced run geometry (per-run size, length, path): snapshot from the app API, `mockup/` data.
- Demo video: exists, file to be supplied.
- Contact: same as indesicards.kongu.edu — Dr. G. S. Rampradheep, Associate Professor, Civil Engineering, Kongu Engineering College (email and phone as published there).
- Pending from user: copyright registration number, inventors list, final domain, demo video file. Never invent these.

## Product Principles

1. Show the product working on real drawings; never a stock "AI" picture.
2. Every number on the page is one the project can defend, with its scope stated.
3. The page speaks the estimator's language: sheets, scales, runs, counts, BOQ.
4. Authorship and the registered status are first-class content, not fine print.

## Accessibility & Inclusion

WCAG 2.2 AA; reduced-motion respected; usable on phones (college visitors) and desktop (industry).

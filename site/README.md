# MEP AI Takeoff — showcase site

Vite + React + TypeScript. Builds to plain static files for a college web server (no Node needed on the server).

## Run locally

```
npm install
npm run dev        # http://localhost:5173
```

## Fill in the pending details

Everything still to come lives in `src/content.ts`:

| Field | What to put |
|---|---|
| `demoVideo` | Copy the video to `public/video/demo.mp4`, then set `'video/demo.mp4'` |
| `registration` | Exactly as on the certificate, e.g. `'L-140582/2026'` |
| `inventors` | `{ name, role, dept }` for each inventor, in certificate order |

Empty fields render as clearly marked "pending" slots, never as invented values.

## Build and hand to IT

```
npm run build      # output in dist/
```

Copy the **contents** of `dist/` to the web root of the subdomain (e.g. `https://xxxx.kongu.edu/`). Paths are relative, so it also works from a sub-folder. No rewrite rules are needed: it is one page with `#section` links.

## Data

`src/data/*.json` and `public/img/` are snapshots of real output from the app (plumbing sheets P-3 and P-6, electrical sheet 27). The site does not call the live app.

## Design

The visual system is documented in `../DESIGN.md` (tokens, the steel pipe system, components). Product facts and the numbers that may be quoted are in `../PRODUCT.md`.

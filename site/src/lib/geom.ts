export type Pt = [number, number]
export type Run = { s: string; f: number; p: Pt[] }
export type Sheet = { w: number; h: number; ft: number; n: number; scale: string; runs: Run[]; view?: [number, number, number, number] }
export type Det = { c: string; p: number; b: [number, number, number, number] }
export type SymSheet = { w: number; h: number; n: number; counts: [string, number][]; det: Det[]; view: [number, number, number, number] }
export type Box = [number, number, number, number]
export type Fit = { s: number; v: Box }

export function bbox(pts: Pt[], pad: number): Box {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
  return [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad]
}

/** Show region vb of a sheet in a box like object-fit: cover; returns scale and the visible viewBox. */
export function fitView(bw: number, bh: number, vb: Box): Fit {
  const s = Math.max(bw / vb[2], bh / vb[3])
  return { s, v: [vb[0] - (bw / s - vb[2]) / 2, vb[1] - (bh / s - vb[3]) / 2, bw / s, bh / s] }
}

export const toBox = (f: Fit, x: number, y: number): Pt => [(x - f.v[0]) * f.s, (y - f.v[1]) * f.s]
export const pts = (r: Run) => r.p.map((p) => p.join(',')).join(' ')
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US')
export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

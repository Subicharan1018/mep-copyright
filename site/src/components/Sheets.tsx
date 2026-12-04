import { useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { bbox, fitView, pts, toBox, type Box, type Fit, type Sheet, type SymSheet } from '../lib/geom'

/** Measure a box and fit a sheet region into it (object-fit: cover on a region). */
function useFit(ref: RefObject<HTMLElement | null>, vb: Box): Fit | null {
  const [fit, setFit] = useState<Fit | null>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setFit(fitView(el.clientWidth, el.clientHeight, vb)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, vb])
  return fit
}

function SheetImg({ src, w, fit, alt, className }: { src: string; w: number; fit: Fit | null; alt: string; className?: string }) {
  if (!fit) return null
  return <img className={className} src={src} alt={alt} style={{ width: w * fit.s, left: -fit.v[0] * fit.s, top: -fit.v[1] * fit.s }} />
}

/** Position a leader tag on geometry and keep it inside the frame. */
function Pin({ fit, at, box, text, yellow }: { fit: Fit | null; at: [number, number]; box: RefObject<HTMLElement | null>; text: string; yellow?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number; lx: number } | null>(null)
  useLayoutEffect(() => {
    if (!fit || !ref.current || !box.current) return
    const [x, y] = toBox(fit, at[0], at[1]), w = ref.current.offsetWidth, bw = box.current.clientWidth
    const cx = Math.min(bw - w / 2 - 8, Math.max(w / 2 + 8, x))
    setPos({ x: cx, y, lx: x - cx })
  }, [fit, at, box])
  return <div ref={ref} className={'pin' + (yellow ? ' y' : '')} style={{ left: pos?.x ?? -999, top: pos?.y ?? 0, ['--lx' as string]: (pos?.lx ?? 0) + 'px' }}>{text}</div>
}

/** Traced runs: drawn lines, an optional flow layer, and hit targets on runs long enough to tap. */
function Runs({ d, hit, flow, lineRef, onHit, minHit = 0, single = false }: { d: Sheet; hit?: boolean; flow?: boolean; lineRef?: RefObject<SVGGElement | null>; onHit?: (i: number, e: React.PointerEvent) => void; minHit?: number; single?: boolean }) {
  const path = useMemo(() => single ? d.runs.map((r) => 'M' + r.p.map((q) => q.join(' ')).join('L')).join('') : '', [d, single])
  const pick = (e: React.PointerEvent) => { const t = e.target as SVGElement; if (t.dataset.i) onHit?.(Number(t.dataset.i), e) }
  return (
    <>
      <g ref={lineRef}>{single ? <path className="run" d={path} /> : d.runs.map((r, i) => <polyline key={i} className="run" points={pts(r)} pathLength={1} />)}</g>
      {flow && <g className="flow">{d.runs.map((r, i) => r.f > 9 ? <polyline key={i} points={pts(r)} /> : null)}</g>}
      {hit && <g onPointerMove={pick} onPointerDown={pick}>
        {d.runs.map((r, i) => r.f >= minHit ? <polyline key={i} className="hit" data-i={i} points={pts(r)} /> : null)}
      </g>}
    </>
  )
}

export function HeroPlan({ d, lineRef }: { d: Sheet; lineRef: RefObject<SVGGElement | null> }) {
  const box = useRef<HTMLDivElement>(null)
  const vb = useMemo<Box>(() => d.view ?? bbox(d.runs.flatMap((r) => r.p), 60), [d])
  const fit = useFit(box, vb)
  const [tip, setTip] = useState<{ x: number; y: number; t: string } | null>(null)
  return (
    <div className="plan" ref={box} onPointerLeave={() => setTip(null)}>
      <i className="notch" aria-hidden="true" />
      <SheetImg src="img/sheet3.jpg" w={d.w} fit={fit} alt="Plumbing plan P-3, first floor area B2, with the pipe runs the software traced drawn over it in blue" />
      {fit && <svg viewBox={fit.v.join(' ')} aria-hidden="true">
        <Runs d={d} hit flow lineRef={lineRef} onHit={(i, e) => {
          const b = box.current!.getBoundingClientRect(), r = d.runs[i]
          setTip({ x: e.clientX - b.left, y: e.clientY - b.top, t: `Pipe run · ${r.f.toFixed(1)} ft` })
        }} />
      </svg>}
      <div className={'pin hover' + (tip ? ' on' : '')} style={{ left: tip?.x ?? 0, top: tip?.y ?? 0 }}>{tip?.t}</div>
      <span className="sheet-id">Plumbing plan P-3 · traced in blue</span>
    </div>
  )
}

const nice = (c: string) => c.replace(/_/g, ' ').replace(/^./, (m) => m.toUpperCase())

export function SymbolSheet({ d, active }: { d: SymSheet; active: string | null }) {
  const box = useRef<HTMLDivElement>(null)
  const fit = useFit(box, d.view)
  const counts = Object.fromEntries(d.counts)
  const V = d.view
  const anchor = d.det.find((q) => q.c === 'duplex_receptacle' && q.b[0] > V[0] + V[2] * .35 && q.b[0] < V[0] + V[2] * .65 && q.b[1] > V[1] + V[3] * .35) ?? d.det[0]
  const at = useMemo<[number, number]>(() => [anchor.b[0] + anchor.b[2] / 2, anchor.b[1] - 4], [anchor])
  return (
    <div className="symsheet" ref={box}>
      <SheetImg src="img/sym27.jpg" w={d.w} fit={fit} alt="Floor plan from the electrical demo set with every detected receptacle and junction box boxed" />
      {fit && <svg viewBox={fit.v.join(' ')} aria-hidden="true">
        {d.det.map((q, i) => <rect key={i} className={'box' + (active ? (q.c === active ? ' on' : ' dim') : '')} x={q.b[0] - 4} y={q.b[1] - 4} width={q.b[2] + 8} height={q.b[3] + 8} />)}
      </svg>}
      <Pin fit={fit} at={at} box={box} text={`${nice(anchor.c)} · 1 of ${counts[anchor.c]}`} yellow />
      <span className="sheet-id">Demo set · sheet 27 · {d.n} found</span>
    </div>
  )
}

export function Tally({ d, active, setActive }: { d: SymSheet; active: string | null; setActive: (c: string | null) => void }) {
  return (
    <table className="tally" aria-label="Symbols found on sheet 27">
      <thead><tr><th scope="col">Found on this sheet</th><th scope="col">Count</th></tr></thead>
      <tbody>
        {d.counts.map(([c, n]) => (
          <tr key={c} data-c tabIndex={0} aria-pressed={active === c} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(c) }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(null) }} onClick={() => setActive(active === c ? null : c)} onFocus={() => setActive(c)} onBlur={() => setActive(null)}>
            <td>{nice(c)}</td><td className="num">{n}</td>
          </tr>
        ))}
        <tr><td><b>Total on sheet</b></td><td className="num"><b>{d.n}</b></td></tr>
      </tbody>
    </table>
  )
}

export function Compare({ d, img, label, view }: { d: Sheet; img: string; label: string; view?: Box }) {
  const box = useRef<HTMLDivElement>(null)
  const vb = useMemo(() => view ?? bbox(d.runs.flatMap((r) => r.p), 40), [d, view])
  const fit = useFit(box, vb)
  const [x, setX] = useState(100)
  const [read, setRead] = useState<string | null>(null)
  const drag = useRef(false)
  const longest = useMemo(() => d.runs.reduce((a, r, i) => (r.f > d.runs[a].f ? i : a), 0), [d])
  const L = d.runs[longest]
  const at = useMemo<[number, number]>(() => {
    const a = L.p[0], b = L.p[L.p.length - 1]
    return [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) + (Math.abs(a[1] - b[1]) > 40 ? Math.abs(a[1] - b[1]) * .35 : 0)]
  }, [L])
  const pct = (e: React.PointerEvent) => { const b = box.current!.getBoundingClientRect(); return Math.min(100, Math.max(0, (e.clientX - b.left) / b.width * 100)) }
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setX(40); return }
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return
      io.disconnect()
      const st = performance.now()
      const step = (t: number) => { const k = Math.min(1, (t - st) / 1500), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; setX(100 - 62 * e); if (k < 1) requestAnimationFrame(step) }
      requestAnimationFrame(step)
    }, { threshold: .5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <>
      <div className="compare" ref={box} role="slider" tabIndex={0} aria-label="Drag to compare the drawing with the traced runs" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x)}
        style={{ ['--x' as string]: x + '%' }}
        onPointerDown={(e) => { if (e.pointerType === 'touch' && !(e.target as HTMLElement).closest('.handle')) return; drag.current = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); setX(pct(e)) }}
        onPointerMove={(e) => { if (drag.current) setX(pct(e)) }}
        onPointerUp={() => { drag.current = false }}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') { setX((v) => Math.max(0, v - 5)); e.preventDefault() } if (e.key === 'ArrowRight') { setX((v) => Math.min(100, v + 5)); e.preventDefault() } }}>
        <div className="layer raw"><SheetImg src={img} w={d.w} fit={fit} alt={`${label} as drawn`} /></div>
        <div className="layer traced">
          <SheetImg src={img} w={d.w} fit={fit} alt="" />
          {fit && <svg viewBox={fit.v.join(' ')} aria-hidden="true">
            <Runs d={d} hit single minHit={4} onHit={(i) => { const r = d.runs[i]; setRead(`one pipe run, ${r.f.toFixed(1)} ft long`) }} />
          </svg>}
        </div>
        <Pin fit={fit} at={at} box={box} text={`Longest run · ${L.f.toFixed(1)} ft`} />
        <div className="handle"><b>
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M9 2L4 7l5 5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
          Drawn · traced
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M5 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" /></svg>
        </b></div>
      </div>
      <p className="readout">{read ? <>Measured: <b>{read}</b></> : 'Drag the handle to compare the drawing with what the software traced. Tap a blue line to read its length.'}</p>
    </>
  )
}

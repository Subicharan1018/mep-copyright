import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import runs3 from './data/runs3.json'
import runs6 from './data/runs6.json'
import sym27 from './data/sym27.json'
import { Arrow, Elbow, Head, Legend, PipeDefs } from './components/Pipes'
import { Register, type RegisterHandle } from './components/Register'
import { Compare, HeroPlan, SymbolSheet, Tally } from './components/Sheets'
import { fmt, reduced, type Sheet, type SymSheet } from './lib/geom'
import { site } from './content'
import { useSiteMotion } from './motion'

const D3 = runs3 as unknown as Sheet
const D6 = runs6 as unknown as Sheet
const SY = sym27 as unknown as SymSheet
const SET_FT = 18209, SET_RUNS = 16871

/** Lay the riser from the hero main down to the outlet elbow, with couplings and wall straps clear of the tees. */
function useRiser(page: React.RefObject<HTMLDivElement | null>, main: React.RefObject<HTMLDivElement | null>, outlet: React.RefObject<HTMLDivElement | null>) {
  const [geo, setGeo] = useState({ top: 0, h: 0, couplings: [] as number[], straps: [] as number[] })
  useLayoutEffect(() => {
    const p = page.current, m = main.current, o = outlet.current
    if (!p || !m || !o) return
    const measure = () => {
      const pr = p.getBoundingClientRect(), mr = m.getBoundingClientRect(), or = o.getBoundingClientRect()
      const top = mr.top - pr.top + mr.height / 2, bottom = or.top - pr.top
      const heads = [...p.querySelectorAll<HTMLElement>('.head')].map((h) => h.getBoundingClientRect().top - pr.top + 30 - top)
      const clear = (y: number, gap: number) => heads.every((h) => Math.abs(h - y) > gap) && y > mr.height + 60 && y < bottom - top - 60
      const couplings: number[] = [], straps: number[] = []
      for (let y = 420; y < bottom - top; y += 640) if (clear(y, 70)) couplings.push(y)
      for (let y = 740; y < bottom - top; y += 640) if (clear(y, 90)) straps.push(y)
      setGeo({ top, h: bottom - top, couplings, straps })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(p)
    document.fonts?.ready.then(measure)
    window.addEventListener('load', measure)
    return () => { ro.disconnect(); window.removeEventListener('load', measure) }
  }, [page, main, outlet])
  return geo
}

const menuLinks: [string, string][] = [['#demo', 'The demo'], ['#flow', 'How it works'], ['#triage', 'Triage'], ['#symbols', 'Level 1 · symbols'], ['#pipes', 'Level 2 · pipes'], ['#copilot', 'Level 3 · copilot'], ['#evidence', 'Evidence'], ['#award', 'Award'], ['#use', 'How to use it'], ['#inventors', 'Team'], ['#contact', 'Contact']]

function FlowButton({ flow, setFlow }: { flow: boolean; setFlow: (v: boolean) => void }) {
  return (
    <button className="flowbtn" type="button" aria-pressed={!flow} onClick={() => setFlow(!flow)}>
      {flow
        ? <><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1h2.5v8H1.5zM6 1h2.5v8H6z" fill="currentColor" /></svg>Pause flow</>
        : <><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>Play flow</>}
    </button>
  )
}

function Header({ flow, setFlow }: { flow: boolean; setFlow: (v: boolean) => void }) {
  const [open, setOpen] = useState(false)
  const first = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (!open) return
    document.documentElement.classList.add('menu-open')
    first.current?.focus()
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc)
    return () => { document.documentElement.classList.remove('menu-open'); window.removeEventListener('keydown', esc) }
  }, [open])
  return (
    <>
    <header className="top">
      <a className="mark" href="#top" aria-label="Autonomous MEP AI Takeoff, top of page"><i aria-hidden="true" /><b>MEP AI Takeoff</b></a>
      <nav aria-label="Sections" className="wide-nav">
        <a href="#flow">How it works</a>
        <a href="#evidence">Evidence</a>
        <a href="#award">Award</a>
        <a href="#inventors">Team</a>
        <a href="#contact">Contact</a>
        <FlowButton flow={flow} setFlow={setFlow} />
      </nav>
      <button className="menubtn" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 18 14" aria-hidden="true">{open ? <path d="M3 1l12 12M15 1L3 13" stroke="currentColor" strokeWidth="2.2" /> : <path d="M0 2h18M0 7h18M0 12h18" stroke="currentColor" strokeWidth="2.2" />}</svg>
        {open ? 'Close' : 'Menu'}
      </button>
    </header>
      <div id="site-menu" className={'menu' + (open ? ' open' : '')} hidden={!open}>
        <nav aria-label="All sections">
          {menuLinks.map(([href, label], i) => <a key={href} ref={i === 0 ? first : undefined} href={href} onClick={(e) => { e.preventDefault(); setOpen(false); history.replaceState(null, '', href); requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector(href)?.scrollIntoView())) }}>{label}</a>)}
        </nav>
        <FlowButton flow={flow} setFlow={setFlow} />
      </div>
    </>
  )
}

function Hero({ mainRef }: { mainRef: React.RefObject<HTMLDivElement | null> }) {
  const reg = useRef<RegisterHandle>(null)
  const lines = useRef<SVGGElement>(null)
  const runsEl = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const g = lines.current
    if (!g || reduced()) return
    const els = [...g.querySelectorAll('polyline')]
    const st = { v: 0 }
    gsap.set(els, { strokeDasharray: 1, strokeDashoffset: 1 })
    reg.current?.set(0)
    const tl = gsap.timeline({ delay: .15 })
    tl.from('.hero .main-pipe', { scaleX: 0, transformOrigin: '0 50%', duration: 1, ease: 'power3.inOut' }, 0)
      .from('.hero .marker', { clipPath: 'inset(0 100% 0 0)', duration: .7, ease: 'power3.out' }, .45)
      .from('.hero .drop .stem, .hero .drop .cone', { scaleY: 0, transformOrigin: '50% 0', duration: .45, ease: 'power2.out' }, .8)
      .from('.hero .drop .flange', { autoAlpha: 0, duration: .2 }, 1.2)
      .to(els, { strokeDashoffset: 0, duration: .55, ease: 'power1.inOut', stagger: { amount: 2.6 } }, 1.1)
      .to(st, { v: 1, duration: 3, ease: 'power2.out', onUpdate() { reg.current?.set(SET_FT * st.v); if (runsEl.current) runsEl.current.textContent = fmt(SET_RUNS * st.v) } }, 1.1)
      .add(() => gsap.set(els, { clearProps: 'strokeDasharray,strokeDashoffset' }))
    return () => { tl.revert(); gsap.set(els, { clearProps: 'strokeDasharray,strokeDashoffset' }); reg.current?.set(SET_FT) }
  }, [])
  return (
    <section className="hero" id="top" aria-labelledby="h1">
      <div className="register" role="img" aria-label="18,209 feet of domestic cold water traced across the plumbing set">
        <Register ref={reg} value={SET_FT} />
        <p className="reg-l"><b><span className="wide-only">ft traced · plumbing.pdf</span><span className="narrow-only">ft · plumbing.pdf</span></b><span ref={runsEl}>{fmt(SET_RUNS)}</span> runs on 6 plan sheets</p>
      </div>
      <div className="main" ref={mainRef}>
        <span className="main-pipe steel-h" aria-hidden="true" />
        <span className="rtee" aria-hidden="true"><span className="collar fit-v" /><span className="cone" /></span>
        <div className="marker" aria-hidden="true">Domestic cold water <Arrow /> 1/8" = 1'-0"<span className="tab" /></div>
      </div>
      <div className="hanger-tag"><a className="tag award-tag" href="#award"><span className="wide-only">Winner · CTD 2026 AI/ML Hackathon</span><span className="narrow-only">CTD 2026 winner</span></a></div>
      <div className="copy">
        <h1 id="h1">AI quantity takeoff for <em>MEP drawing sets</em></h1>
        <p className="lede">Drop in a PDF set. Notes pages are set aside, 22 kinds of MEP symbol are counted, every pipe and duct run is measured from the drawing's own CAD lines at its scale, and a Copilot prices the bill of quantities with numbers you can trace back to the sheet.</p>
        <div className="actions">
          <a className="tag" href="#demo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8z" fill="currentColor" /></svg>Watch the demo</a>
          <a className="link" href="#contact">Contact the inventors</a>
        </div>
      </div>
      <div className="plan-wrap">
        <span className="drop" aria-hidden="true"><span className="cone" /><span className="stem steel-v" /><span className="flange fit-h"><i /><i /><i /></span></span>
        <HeroPlan d={D3} lineRef={lines} />
      </div>
    </section>
  )
}

const icons = {
  pdf: <><rect x="9" y="13" width="40" height="32" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" /><path d="M17 22h24M17 29h24M17 36h14" stroke="#15181D" strokeWidth="2.5" /></>,
  triage: <path d="M11 13h36L33 31v12l-8 4V31z" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" strokeLinejoin="round" />,
  symbols: <><rect x="10" y="12" width="15" height="15" fill="#F2C230" stroke="#15181D" strokeWidth="2.5" /><rect x="33" y="12" width="15" height="15" fill="#F2C230" stroke="#15181D" strokeWidth="2.5" /><rect x="21" y="33" width="15" height="15" fill="#F2C230" stroke="#15181D" strokeWidth="2.5" /></>,
  pipes: <path d="M8 44V28c0-5 4-9 9-9h33M8 44h-0M50 13v12M44 19h12" fill="none" stroke="#15181D" strokeWidth="2.5" />,
  db: <><ellipse cx="29" cy="15" rx="17" ry="6" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" /><path d="M12 15v26c0 3.3 7.6 6 17 6s17-2.7 17-6V15M12 28c0 3.3 7.6 6 17 6s17-2.7 17-6" fill="none" stroke="#15181D" strokeWidth="2.5" /></>,
  chat: <><path d="M9 12h40v26H27l-10 8v-8H9z" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" strokeLinejoin="round" /><path d="M18 22h22M18 29h14" stroke="#15181D" strokeWidth="2.5" /></>,
  boq: <><rect x="10" y="10" width="38" height="38" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" /><path d="M10 22h38M10 34h38M24 10v38" stroke="#15181D" strokeWidth="2" /></>,
}
const stations: [keyof typeof icons, string, string][] = [
  ['pdf', 'PDF set', 'Multi-page blueprint PDFs, as issued. PNG, TIFF and JPG also work.'],
  ['triage', 'Triage', 'Notes, schedules and spec pages are taken out before any detector runs.'],
  ['symbols', 'Symbols', 'Level 1 counts 22 MEP symbol classes on tiled sheets.'],
  ['pipes', 'Pipes & ducts', 'Level 2 traces runs from the CAD vectors and measures them at the title-block scale.'],
  ['db', 'One database', 'Every box and every run is stored with its sheet and position.'],
  ['chat', 'Copilot', 'Level 3 answers quantity and cost questions through tools that read the database.'],
  ['boq', 'BOQ', 'Excel, CSV and JSON, plus an IFC4 model for BIM tools.'],
]
const sheetsList: [number, string, string][] = [[2, 'P-2', '7,332 ft'], [3, 'P-3', '2,051 ft'], [4, 'P-4', '584 ft'], [5, 'P-5', '5,249 ft'], [6, 'P-6', '2,994 ft'], [7, 'P-7', '0 ft']]

function Triage() {
  const man = useRef<HTMLDivElement>(null), fig = useRef<HTMLElement>(null), tray = useRef<HTMLDivElement>(null)
  const [go, setGo] = useState(false), [drop, setDrop] = useState(200)
  useLayoutEffect(() => {
    const m = () => { if (fig.current && tray.current && !go) setDrop(tray.current.getBoundingClientRect().top - fig.current.getBoundingClientRect().top) }
    m()
    const ro = new ResizeObserver(m)
    if (man.current) ro.observe(man.current)
    return () => ro.disconnect()
  }, [go])
  useEffect(() => {
    if (reduced()) { setGo(true); return }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { setGo(true); io.disconnect() } }, { threshold: .5 })
    if (man.current) io.observe(man.current)
    return () => io.disconnect()
  }, [])
  return (
    <div className={'manifold' + (go ? ' go' : '')} ref={man} style={{ ['--drop' as string]: drop + 'px' }}>
      <div className="bar steel-h" style={{ ['--od' as string]: 'var(--od-branch)' }} />
      <div className="sheets">
        <div className="sh notes"><figure ref={fig}><img src="img/thumb1.jpg" alt="Sheet P-1: plumbing legend, abbreviations and general notes" /></figure><p className="lab"><b>P-1 notes</b><span>set aside</span></p></div>
        {sheetsList.map(([n, id, ft]) => <div className="sh" key={n}><figure><img src={`img/thumb${n}.jpg`} alt={`Sheet ${id}: plumbing ${n === 7 ? 'details' : 'plan'}`} /></figure><p className="lab"><b>{id}</b><span className="num">{ft}</span></p></div>)}
      </div>
      <div className="drain">
        <div><div className="tray" ref={tray} aria-hidden="true" /><p className="cap-l tray-l">Set aside</p></div>
        <div className="text">
          <p className="say">A schedule's ruled border is a long, straight, dark line. To a line detector it is a pipe, so tables never reach the tracer.</p>
          <p className="prose" style={{ marginTop: 14 }}>Phase 0 reads each page first and sets aside legends, notes, schedules and spec sheets, so no table is measured and no checkbox is counted as a symbol. On the unlabelled test sets, about 42 % of the length a tracer would otherwise have measured sat in tables, notes and details.</p>
        </div>
      </div>
    </div>
  )
}

/** Demo player: a click-to-load YouTube embed (nothing loads from YouTube until play), or a local file. */
function Demo() {
  const [play, setPlay] = useState(false)
  const id = site.demoYouTube
  if (site.demoVideo) return <figure className="video"><video controls preload="metadata" poster={site.demoPoster} src={site.demoVideo}>Your browser cannot play this video.</video></figure>
  if (!id) return <figure className="video"><img src={site.demoPoster} alt="A sheet from the electrical demo set, the kind of drawing the walkthrough processes" /><span className="slot">Demo video · file pending</span></figure>
  return (
    <figure className="video">
      {play
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`} title="MEP AI Takeoff demo walkthrough" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <button type="button" className="yt" onClick={() => setPlay(true)} aria-label="Play the demo video">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
            <svg className="play" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="46" fill="#F2C230" stroke="#15181D" strokeWidth="3" /><path d="M39 30v36l29-18z" fill="#15181D" /></svg>
            <span className="slot">Play the demo · YouTube</span>
          </button>}
    </figure>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const c = site.contact
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `${f.get('msg')}\n\n— ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent('MEP AI Takeoff: enquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <div className="contact">
      <div className="person">
        <b>{c.name}</b>
        <span>{c.role}<br />{c.org}</span>
        <dl>
          <dt>Email</dt><dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
          <dt>Phone</dt><dd><a href={`tel:${c.tel}`}>{c.phone}</a></dd>
        </dl>
      </div>
      <form onSubmit={submit} aria-label="Write to the inventors">
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>What would you like to talk about?<textarea name="msg" placeholder="A pilot on your drawings, licensing, research collaboration…" required /></label>
        <div><button className="tag" type="submit">Write the email</button></div>
        <p className="form-msg" role="status">{sent ? `Your email app should open with the message addressed to ${c.email}. If it did not, write to that address directly.` : 'This opens your email app with the message ready to send.'}</p>
      </form>
    </div>
  )
}

export default function App() {
  const [flow, setFlow] = useState(() => !reduced() && new URLSearchParams(location.search).get('flow') !== 'off')
  const [active, setActive] = useState<string | null>(null)
  const page = useRef<HTMLDivElement>(null), main = useRef<HTMLDivElement>(null), outlet = useRef<HTMLDivElement>(null)
  const riser = useRiser(page, main, outlet)
  useSiteMotion(page)
  useEffect(() => { document.documentElement.classList.toggle('still', !flow) }, [flow])
  // the page is built after load, so honour a #section link once it exists
  useEffect(() => { const id = decodeURIComponent(location.hash.slice(1)); if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()) }, [])
  useEffect(() => { const v = new URLSearchParams(location.search).get('pipes'); if (v) document.documentElement.dataset.pipes = v }, [])
  const hasVideo = !!site.demoVideo || !!site.demoYouTube
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PipeDefs />
      <Header flow={flow} setFlow={setFlow} />
      <div className="page" ref={page}>
        <div className="riser steel-v" aria-hidden="true" style={{ ['--riser-top' as string]: riser.top + 'px', ['--riser-h' as string]: riser.h + 'px' }}>
          {riser.couplings.map((y) => <span key={'c' + y} className="coupling fit-v" style={{ top: y }} />)}
          {riser.straps.map((y) => <span key={'s' + y} className="strap" style={{ top: y }}><b /><i /><b /></span>)}
        </div>
        <Hero mainRef={main} />
        <main id="main">
          <section className="run-sec" id="manual" aria-labelledby="h-man">
            <Head id="h-man" name="By hand, today" detail="days per set" />
            <div className="manual">
              <div className="register"><Register value={925} small /><p className="reg-l"><b>symbols to count</b>electrical set, 99 pages</p></div>
              <div className="register"><Register value={16871} small /><p className="reg-l"><b>pipe runs to measure</b>plumbing set, 7 pages</p></div>
              <p className="say">An estimator counts every receptacle and damper and scales every duct and pipe off the sheet, by hand, then types it all into a spreadsheet. On these two sets alone that is 925 symbols and 16,871 runs. The studio does that pass in one upload.</p>
            </div>
          </section>

          <section className="run-sec" id="demo" aria-labelledby="h-demo">
            <Head id="h-demo" name="The demo" detail={hasVideo ? 'one set, end to end' : 'video file pending'} valve="V-1" />
            <div className="demo">
              <Demo />
              <div>
                <p className="say">Upload, triage, count, trace, ask, export: a real MEP drawing set run through the studio.</p>
                <p className="prose" style={{ marginTop: 14 }}>The notes pages leave the line, symbols are boxed and counted, cold-water runs are traced from the PDF vectors, the Copilot is asked for footage and cost, and the bill of quantities goes out to Excel.</p>
              </div>
            </div>
          </section>

          <section className="run-sec" id="flow" aria-labelledby="h-flow">
            <Head id="h-flow" name="How it flows" detail="PDF in, priced BOQ out" />
            <div className="stations">
              <span className="line steel-h" style={{ height: 'var(--od-branch)' }} aria-hidden="true" /><span className="pulse" aria-hidden="true" />
              {stations.map(([k, h, p]) => <div className="st" key={k}><svg className="ic" viewBox="0 0 58 58" aria-hidden="true">{icons[k]}</svg><h3>{h}</h3><p>{p}</p></div>)}
            </div>
          </section>

          <section className="run-sec" id="triage" aria-labelledby="h-triage">
            <Head id="h-triage" name="Triage" detail="notes pages diverted" />
            <Triage />
          </section>

          <section className="run-sec" id="symbols" aria-labelledby="h-sym">
            <Head id="h-sym" name="Level 1" detail="every symbol counted" />
            <div className="l1">
              <div>
                <p className="prose">Sheets are cut into overlapping tiles and run through a YOLO detector trained on 22 MEP symbol classes. A density-aware fusion merges duplicates across tiles without merging two receptacles that sit side by side on a wall.</p>
                <Tally d={SY} active={active} setActive={setActive} />
                <p className="prose" style={{ marginTop: 18, fontSize: 15 }}>Point at or tap a row to light that symbol on the sheet.</p>
              </div>
              <SymbolSheet d={SY} active={active} />
            </div>
          </section>

          <section className="run-sec" id="pipes" aria-labelledby="h-pipes">
            <Head id="h-pipes" name="Level 2" detail="measured from the CAD lines" />
            <Compare d={D6} />
            <div className="cols2">
              <p className="prose">A PDF exported from CAD still carries every line as geometry, with its pen width, colour and dash. Level 2 reads those vectors, keeps the pipe pens, joins segments into continuous runs, collapses double-line ducts to one centreline and converts to feet with the scale read from the title block.</p>
              <p className="prose">A stroke-style rule and a LightGBM classifier each pick the pipe lines. The classifier takes over only where the rule finds six times too little, because the two fail on different sheets: together no sheet collapses to near zero, where the rule alone left nine.</p>
            </div>
          </section>

          <section className="run-sec" id="copilot" aria-labelledby="h-cop">
            <Head id="h-cop" name="Level 3" detail="the copilot prices it" major />
            <div className="l3">
              <div className="chat">
                <div className="turn">
                <p className="msg q">What is the total linear footage of Domestic Cold Water?</p>
                <span className="tool"><i />get_level2_runs · <span className="t">4.7 s</span></span>
                <div className="ans"><span className="big" data-to="448.09" data-dec="2" data-suf=" ft">448.09 ft</span>
                  <table><tbody><tr><td>System</td><td>Domestic Cold Water</td></tr><tr><td>Runs</td><td className="n">219</td></tr><tr><td>Metric</td><td className="n">136.6 m</td></tr></tbody></table></div>
                </div>
                <hr />
                <div className="turn">
                <p className="msg q">What is the total estimated cost of this drawing?</p>
                <span className="tool"><i />get_combined_takeoff_summary · <span className="t">10.1 s</span></span>
                <div className="ans"><span className="big" data-to="13550.56" data-dec="2" data-pre="$">$13,550.56</span>
                  <table><tbody><tr><td>Includes</td><td>material + labour</td></tr><tr><td>Covers</td><td>symbols + runs</td></tr></tbody></table></div>
                </div>
                <p className="src">Both answers recorded in the live evaluation of 2 Oct 2026 on drawing DOC_5C3F6D072B. Unit costs come from the project's sample RSMeans table and are illustrative.</p>
              </div>
              <div>
                <p className="say">The Copilot never looks at the drawing. It answers only by calling tools that read the takeoff database.</p>
                <p className="prose" style={{ marginTop: 14 }}>A check after each answer flags any number that did not come from a tool, and questions outside takeoff and costing are refused before the agent runs. The same 15 tools are served over MCP, so any MCP client, such as Claude Desktop, can query a takeoff.</p>
              </div>
            </div>
          </section>

          <section className="run-sec" id="evidence" aria-labelledby="h-ev">
            <Head id="h-ev" name="Evidence" detail="every number with its scope" major />
            <table className="ledger">
              <thead><tr><th scope="col">Measure</th><th scope="col">Result</th><th scope="col">Measured on</th></tr></thead>
              <tbody>
                <tr><td>Symbol takeoff accuracy</td><td>84.11 %</td><td>6 frozen held-out sheets, 201 symbols, fresh GPU run; 95 % CI 73.3–92.9<span className="hist">20 Aug 44.18 % → 23 Aug 58.64 % → 26 Aug 80.45 % → 2 Oct 84.11 %</span></td></tr>
                <tr><td>Count error per sheet</td><td>3.33</td><td>Mean absolute error on the same 6 sheets (207 found against 201 true)</td></tr>
                <tr><td>Pipe &amp; duct length-F1</td><td>0.929</td><td>All 44 organiser-labelled sheets, each scored on a project the model never saw</td></tr>
                <tr><td>Sheets near 0 %</td><td>0 of 44</td><td>With the rule and classifier together; the stroke rule alone left 9</td></tr>
                <tr><td>Locked test sheets</td><td>95.7 %</td><td>Mean length-F1 on 9 sheets held back from all tuning</td></tr>
                <tr><td>Copilot golden set</td><td>46/46</td><td>16 questions answered with the exact number, 30 off-topic or injection prompts refused</td></tr>
                <tr><td>Upload pipeline</td><td>135 s → 63 s</td><td>10 real pages, parallel page pipeline, identical results</td></tr>
              </tbody>
            </table>
            <p className="note">No surveyed footage exists for these drawings, so Level 2 is reported as detection quality against the organisers' per-stroke labels, not as footage accuracy. Numbers that could not be reproduced on a fresh run have been withdrawn.</p>
          </section>

          <section className="run-sec" id="award" aria-labelledby="h-aw">
            <Head id="h-aw" name="CTD 2026" detail="AI/ML hackathon winner" />
            <div className="award">
              <figure className="a1"><img src="img/ctd-stage.jpg" alt="Team Winter Wolfs on stage at Construction Technology Day 2026 holding the AI/ML Hackathon Winner cheque" loading="lazy" /></figure>
              <figure><img src="img/college-cheque.jpg" alt="The team presenting the winner's cheque at Kongu Engineering College" loading="lazy" /></figure>
              <figure><img src="img/ctd-audience.jpg" alt="Team members in the audience at Construction Technology Day 2026" loading="lazy" /></figure>
            </div>
            <div className="award-text">
              <p className="cheque"><span className="num">₹1,00,000</span><b>AI/ML Hackathon Winner</b></p>
              <p className="prose">Construction Technology Day 2026, organised by CTAI, the Construction Technology Alliance Institute. The track was Design Management for MEP with AI: count the symbols, measure the runs, and build a copilot over the result. Team Winter Wolfs delivered all three levels as one system.</p>
            </div>
          </section>

          <section className="run-sec" id="use" aria-labelledby="h-use">
            <Head id="h-use" name="How to use it" detail="four steps" />
            <ol className="steps">
              <li className="step"><h3><span>1</span>Upload</h3><p>Drag a PDF set into the studio, up to 500 MB. Pages are triaged and processed in parallel.</p></li>
              <li className="step"><h3><span>2</span>Review</h3><p>Pan and zoom each sheet with symbol boxes and traced runs drawn over it. Fix the scale if a sheet has none.</p></li>
              <li className="step"><h3><span>3</span>Ask</h3><p>Ask for counts, footage, cost or a comparison between revisions. Every answer shows the tool it used.</p></li>
              <li className="step"><h3><span>4</span>Export</h3><p>Download the bill of quantities as Excel, CSV or JSON, or an IFC4 model for Revit and other BIM tools.</p></li>
            </ol>
          </section>

          <section className="run-sec" id="inventors" aria-labelledby="h-inv">
            <Head id="h-inv" name="Inventors" detail="team winter wolfs" />
            {site.inventors.length > 0
              ? <ul className="crew">{site.inventors.map((p) => (
                  <li key={p.name}>
                    {p.photo && <figure><img src={p.photo} alt={`Portrait of ${p.name}`} loading="lazy" /></figure>}
                    <b>{p.name}</b>
                    <span>{[p.role, p.dept].filter(Boolean).join(' · ') || 'Team Winter Wolfs'}<br />Kongu Engineering College</span>
                  </li>))}</ul>
              : <div className="slot-frame"><span className="sheet-id">Pending · certificate list</span><p className="slotnote">The inventors' names, designations and departments will be listed here exactly as they appear on the copyright certificate.</p></div>}
          </section>

          <section className="run-sec" id="contact" aria-labelledby="h-con">
            <Head id="h-con" name="Contact" detail="kongu engineering college" valve="V-2" />
            <Contact />
          </section>
        </main>
        <div className="outlet" ref={outlet} aria-hidden="true">
          <Elbow />
          <span className="run steel-h" />
          <span className="flange fit-v" />
          <div className="plate"><span className="hooks" /><span className="band"><Legend name="BOQ out" detail="Excel · CSV · JSON · IFC4" /></span></div>
        </div>
      </div>
      <footer className="end">
        <div className="end-grid">
          <div>
            <p className="copyr">© copyright {site.year}. registered ({site.registration || `L-_____/${site.year}`})</p>
            <small>Autonomous MEP AI Takeoff &amp; Copilot Studio · Team Winter Wolfs · Kongu Engineering College</small>
          </div>
          <nav aria-label="Footer"><a href="#demo">Demo</a><a href="#evidence">Evidence</a><a href="#award">Award</a></nav>
          <nav aria-label="Footer, people"><a href="#inventors">Inventors</a><a href="#contact">Contact</a></nav>
        </div>
      </footer>
    </>
  )
}


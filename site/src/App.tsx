import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import runs3 from './data/runs3.json'
import runs5 from './data/runs5.json'
import sym27 from './data/sym27.json'
import { Arrow, Elbow, Head, Legend, PipeDefs } from './components/Pipes'
import { Register } from './components/Register'
import { Compare, HeroPlan, SymbolSheet, Tally } from './components/Sheets'
import { reduced, type Sheet, type SymSheet } from './lib/geom'
import { site } from './content'
import { useSiteMotion } from './motion'

const D3 = runs3 as unknown as Sheet
const D5 = runs5 as unknown as Sheet
const SY = sym27 as unknown as SymSheet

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

const menuLinks: [string, string][] = [['#work', 'The work'], ['#problem', 'The problem'], ['#idea', 'The idea'], ['#method', 'The method'], ['#result', 'The result'], ['#screens', 'Screens'], ['#use', 'How to use it'], ['#scope', 'What it covers'], ['#award', 'Awards'], ['#inventors', 'Inventors'], ['#contact', 'Contact']]

const keywords = ['quantity takeoff', 'MEP drawings', 'symbol detection', 'CAD vector tracing', 'page triage', 'bill of quantities', 'grounded AI copilot']

function Hero({ mainRef }: { mainRef: React.RefObject<HTMLDivElement | null> }) {
  const lines = useRef<SVGGElement>(null)
  useEffect(() => {
    const g = lines.current
    if (!g || reduced()) return
    const els = [...g.querySelectorAll('polyline')]
    gsap.set(els, { strokeDasharray: 1, strokeDashoffset: 1 })
    const tl = gsap.timeline({ delay: .15 })
    tl.from('.hero .main-pipe', { scaleX: 0, transformOrigin: '0 50%', duration: 1, ease: 'power3.inOut' }, 0)
      .from('.hero .marker', { clipPath: 'inset(0 100% 0 0)', duration: .7, ease: 'power3.out' }, .45)
      .from('.hero .drop .stem, .hero .drop .cone', { scaleY: 0, transformOrigin: '50% 0', duration: .45, ease: 'power2.out' }, .8)
      .from('.hero .drop .flange', { autoAlpha: 0, duration: .2 }, 1.2)
      .to(els, { strokeDashoffset: 0, duration: .55, ease: 'power1.inOut', stagger: { amount: 2.4 } }, 1.1)
      .add(() => gsap.set(els, { clearProps: 'strokeDasharray,strokeDashoffset' }))
    return () => { tl.revert(); gsap.set(els, { clearProps: 'strokeDasharray,strokeDashoffset' }) }
  }, [])
  return (
    <section className="hero" id="top" aria-labelledby="h1">
      <p className="regd">Original software by Team Winter Wolfs, Kongu Engineering College. Winner of the <a href="#award">CTD 2026 AI/ML Hackathon</a>.</p>
      <div className="main" ref={mainRef}>
        <span className="main-pipe steel-h" aria-hidden="true" />
        <span className="rtee" aria-hidden="true"><span className="collar fit-v" /><span className="cone" /></span>
        <div className="marker" aria-hidden="true">Plumbing drawing <Arrow /> bill of quantities<span className="tab" /></div>
      </div>
      <div className="copy">
        <h1 id="h1">Autonomous MEP AI Takeoff <em>&amp; Copilot Studio</em></h1>
        <p className="lede">Software that reads the plumbing, electrical and air-conditioning drawings of a building and works out, by itself, how much material the job needs and what it will cost.</p>
        <p className="keywords"><b>Keywords:</b> {keywords.join(", ")}</p>
        <div className="actions">
          <a className="tag" href="#result"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.5v13L14 8z" fill="currentColor" /></svg>Watch the demo</a>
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
  sort: <path d="M11 13h36L33 31v12l-8 4V31z" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" strokeLinejoin="round" />,
  count: <><rect x="10" y="12" width="15" height="15" fill="#F2C230" stroke="#15181D" strokeWidth="2.5" /><rect x="33" y="12" width="15" height="15" fill="#F2C230" stroke="#15181D" strokeWidth="2.5" /><rect x="21" y="33" width="15" height="15" fill="#F2C230" stroke="#15181D" strokeWidth="2.5" /></>,
  measure: <path d="M8 44V28c0-5 4-9 9-9h33M8 44h-0M50 13v12M44 19h12" fill="none" stroke="#15181D" strokeWidth="2.5" />,
  ask: <><path d="M9 12h40v26H27l-10 8v-8H9z" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" strokeLinejoin="round" /><path d="M18 22h22M18 29h14" stroke="#15181D" strokeWidth="2.5" /></>,
  export: <><rect x="10" y="10" width="38" height="38" fill="#F3F0E8" stroke="#15181D" strokeWidth="2.5" /><path d="M10 22h38M10 34h38M24 10v38" stroke="#15181D" strokeWidth="2" /></>,
}
const stages: [keyof typeof icons, string, string, string][] = [
  ['sort', '#stage-1', 'Sort the pages', 'Notes, legends and tables are set aside. Only the plan sheets go on.'],
  ['count', '#stage-2', 'Count the symbols', 'Every socket, light, damper and diffuser is found and counted.'],
  ['measure', '#stage-3', 'Measure the pipes', 'Pipe and duct runs are traced from the drawing’s own lines and measured to scale.'],
  ['ask', '#stage-4', 'Ask and price', 'An assistant answers questions about quantities and cost from the measured data.'],
  ['export', '#stage-5', 'Export', 'The bill of quantities is saved as a spreadsheet or a 3D building model file.'],
]

const particulars: [string, string][] = [
  ['Title of the work', 'Autonomous MEP AI Takeoff & Copilot Studio'],
  ['Class of work', 'Computer software (literary work)'],
  ['Version', 'CTD 2026 hackathon build'],
  ['Programming languages', 'Python; HTML, CSS and JavaScript for the user interface'],
  ['Main components used', 'PyMuPDF, PyTorch with Ultralytics YOLO, LightGBM, LangGraph, FastMCP, FastAPI, SQLite'],
  ['Authors', 'Vijayakanth V, Subicharan Ravishankar, Sanjay C'],
  ['Applicant', 'The authors, jointly'],
  ['Institution', 'Kongu Engineering College'],
  ['Year of creation', '2026'],
  ['Status', 'Unpublished. The source code is held in a private repository. Copyright application to be filed.'],
]

const scope: [string, string][] = [
  ['Page triage module', 'reads every page of a drawing set and sets aside notes, legends, schedules and tables'],
  ['Symbol detection module', 'tiles each sheet, detects and counts 22 classes of MEP symbol, and merges duplicates'],
  ['Linear measurement module', 'extracts CAD vector lines, selects pipe and duct lines with a rule and a trained model, joins them into runs and measures them at the drawing scale'],
  ['Takeoff database', 'stores every symbol and run with its sheet, position and size'],
  ['Copilot and tool server', 'an AI assistant and a set of engineering tools that answer quantity and cost questions only from the stored data'],
  ['Exporters', 'Excel, CSV and JSON bills of quantities and an IFC 3D building model'],
  ['User interface', 'the studio, drawing viewer, method comparison page and 3D model viewer, with their designed screens and layouts'],
]

const screens: [string, string, string][] = [
  ['img/screens/vis-plumbing.jpg', 'Measuring: plumbing plan P-5 with every traced pipe drawn in blue', 'The software’s drawing viewer showing plumbing plan P-5 with the traced pipe runs overlaid in blue'],
  ['img/screens/vis-electrical.jpg', 'Counting: an electrical plan with each detected symbol boxed', 'The drawing viewer showing an electrical plan with detected symbols boxed and labelled'],
  ['img/screens/chat.jpg', 'Asking: the assistant answers from the measured data and shows the tool it used', 'The assistant answering a question about pipe footage with a table of measured totals'],
  ['img/screens/bim.jpg', 'Exporting: the plumbing set as a 3D building model (IFC) with 16,871 pipe segments', 'The 3D model viewer showing the plumbing set exported as an IFC building model'],
]

const ideas: [string, string, string][] = [
  ['Reads the drawing’s own lines', 'CAD vector tracing', 'A PDF made in CAD software still holds every line as exact geometry. The software measures those lines directly instead of a scanned picture, so lengths come out at the true scale of the drawing.'],
  ['Sorts the pages before reading them', 'Page triage', 'Legends, notes and tables are set aside first. A table border looks exactly like a pipe to a computer, so this one step removes a whole class of mistakes.'],
  ['Two independent checks on every pipe', 'Rule + learned model', 'A drafting-standards rule and a trained model each pick out the pipes on a sheet. They make different mistakes, so when one misses, the other catches it.'],
  ['An assistant that cannot invent numbers', 'Grounded AI copilot', 'The assistant never looks at the drawing and never guesses. It answers only by looking up the measured data, so every figure it gives can be traced back to a sheet.'],
]

/** How the parts fit together: two lanes after triage, one database, the copilot, the outputs. */
function Architecture() {
  return (
    <figure className="arch" aria-label="Architecture of the software">
      <div className="node in"><b>Drawing set</b><span>PDF from CAD software</span></div>
      <div className="node"><b>Page triage</b><span>notes, legends and tables set aside</span></div>
      <div className="lanes">
        <div className="node"><b>Symbol detection</b><span>sheet tiles → YOLO detectors → duplicate fusion → per-class thresholds</span></div>
        <div className="node"><b>Pipe and duct measurement</b><span>CAD vectors → stroke rule + LightGBM model → joined runs and centre lines → scale from the title block</span></div>
      </div>
      <div className="node"><b>Takeoff database</b><span>every symbol and run, with sheet and position</span></div>
      <div className="node"><b>Copilot</b><span>LangGraph agent, MCP tool server, scope guard, number check</span></div>
      <div className="node out"><b>Outputs</b><span>Excel, CSV, JSON, IFC 3D model; web viewer</span></div>
    </figure>
  )
}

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
        <a href="#problem">Problem</a>
        <a href="#idea">Idea</a>
        <a href="#method">Method</a>
        <a href="#result">Result</a>
        <a href="#screens">Screens</a>
        <a href="#inventors">Inventors</a>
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

const sheetsList: [number, string, string][] = [[2, 'P-2', 'plan'], [3, 'P-3', 'plan'], [4, 'P-4', 'plan'], [5, 'P-5', 'plan'], [6, 'P-6', 'plan'], [7, 'P-7', 'details']]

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
        {sheetsList.map(([n, id, ft]) => <div className="sh" key={n}><figure><img src={`img/thumb${n}.jpg`} alt={`Sheet ${id}: plumbing ${n === 7 ? 'details' : 'plan'}`} /></figure><p className="lab"><b>{id}</b><span>{ft}</span></p></div>)}
      </div>
      <div className="drain">
        <div><div className="tray" ref={tray} aria-hidden="true" /><p className="cap-l tray-l">Set aside</p></div>
        <div className="text">
          <p className="say">First, each page is read and sorted. Pages of notes, legends and tables are set aside.</p>
          <p className="prose" style={{ marginTop: 14 }}>To a computer, the ruled border of a table looks exactly like a pipe. By setting those pages aside before anything is measured, no table is ever counted as pipe and no tick box is counted as a symbol. Here the notes page P-1 drops out; plans P-2 to P-7 go on.</p>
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
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent('MEP AI Takeoff: research collaboration enquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`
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
      <form onSubmit={submit} aria-label="Write to the team about research or academic collaboration">
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Your message<textarea name="msg" placeholder="Your institution and the research or academic work you have in mind" required /></label>
        <div><button className="tag" type="submit">Send by email</button></div>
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

          <section className="run-sec" id="work" aria-labelledby="h-work">
            <Head id="h-work" title="Particulars of the work" major />
            <dl className="particulars">
              {particulars.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </section>

          <section className="run-sec" id="problem" aria-labelledby="h-problem">
            <Head id="h-problem" title="The problem" major />
            <div className="problem">
              <div>
                <p className="say">Before a building is built, someone has to count everything that goes into it.</p>
                <p className="prose" style={{ marginTop: 16 }}>MEP stands for the mechanical, electrical and plumbing parts of a building: its pipes, ducts, wiring, sockets, lights and fans. They are shown on drawings. To price the job, an estimator goes through every drawing by hand, counts each symbol, measures each pipe with a scale ruler and types the totals into a spreadsheet.</p>
                <p className="prose">One set of drawings can take days. A missed symbol or a wrongly read scale changes the cost, and nobody can easily check where a number came from.</p>
              </div>
              <div className="problem-counts">
                <p className="counts-l">On just two real drawing sets:</p>
                <div className="register"><Register value={925} small /><p className="reg-l"><b>symbols to count</b>electrical set, 99 pages</p></div>
                <div className="register"><Register value={16871} small /><p className="reg-l"><b>pipe pieces to measure</b>plumbing set, 7 pages</p></div>
              </div>
            </div>
          </section>

          <section className="run-sec" id="idea" aria-labelledby="h-idea">
            <Head id="h-idea" title="The idea" major />
            <p className="say idea-lead">The software reads a drawing the way an engineer does, and every number it produces can be traced back to the sheet it came from. Four things make this approach new.</p>
            <ol className="ideas">
              {ideas.map(([h, k, p]) => (
                <li key={k}>
                  <h3>{h}</h3>
                  <p className="prose">{p}</p>
                  <p className="kw">Keyword: {k}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="run-sec" id="method" aria-labelledby="h-method">
            <Head id="h-method" title="The method" major />
            <p className="prose method-lead">A set of drawings goes in as a PDF file. It passes through five stages, one after another, and comes out as a priced list of materials.</p>
            <div className="stations">
              <span className="line steel-h" style={{ height: 'var(--od-branch)' }} aria-hidden="true" /><span className="pulse" aria-hidden="true" />
              {stages.map(([k, href, h, p], i) => <a className="st" key={k} href={href}><svg className="ic" viewBox="0 0 58 58" aria-hidden="true">{icons[k]}</svg><h3><span className="sn">{i + 1}</span>{h}</h3><p>{p}</p></a>)}
            </div>
            <h3 className="sub-h">How the parts fit together</h3>
            <Architecture />
          </section>

          <section className="run-sec" id="stage-1" aria-labelledby="h-s1">
            <Head id="h-s1" n={1} title="Sort the pages" />
            <Triage />
          </section>

          <section className="run-sec" id="stage-2" aria-labelledby="h-s2">
            <Head id="h-s2" n={2} title="Count the symbols" />
            <div className="l1">
              <div>
                <p className="say">The software finds every symbol on a sheet and counts it by type.</p>
                <p className="prose" style={{ marginTop: 14 }}>It looks at the drawing in small overlapping pieces, so even tiny symbols are seen, then joins the pieces back together without counting any symbol twice. It knows 22 kinds of symbol, from sockets and switches to fire dampers and air diffusers.</p>
                <Tally d={SY} active={active} setActive={setActive} />
                <p className="prose" style={{ marginTop: 14, fontSize: 15 }}>Tap a row to light that symbol on the sheet.</p>
              </div>
              <SymbolSheet d={SY} active={active} />
            </div>
          </section>

          <section className="run-sec" id="stage-3" aria-labelledby="h-s3">
            <Head id="h-s3" n={3} title="Measure the pipes" />
            <div className="s3-intro">
              <p className="say">The software follows each pipe along the drawing’s own lines and measures it at the drawing’s scale.</p>
              <p className="prose">Drag the handle across the plumbing plan below. On the left is the drawing as the engineer drew it. On the right, every pipe the software found is traced in blue: the sanitary and storm lines, their branches and the floor drains.</p>
            </div>
            <Compare d={D5} img="img/sheet5.jpg" label="Plumbing plan P-5, first floor area B5" view={[230, 890, 1460, 860]} />
            <ol className="how">
              <li><b>Read the lines.</b> The drawing file is opened as geometry, not as a picture, so every line has an exact start, end, thickness and style.</li>
              <li><b>Pick the pipes.</b> The rule and the trained model each choose which lines are pipes, ignoring walls, text and table borders.</li>
              <li><b>Join and measure.</b> Short pieces are joined into continuous runs, double lines are reduced to one centre line, and the length is converted to feet using the scale written on the sheet.</li>
            </ol>
          </section>

          <section className="run-sec" id="stage-4" aria-labelledby="h-s4">
            <Head id="h-s4" n={4} title="Ask and price" />
            <div className="l3">
              <div className="chat">
                <div className="turn">
                  <p className="msg q">What is the total linear footage of Domestic Cold Water?</p>
                  <span className="tool"><i />looks up measured pipes · <span className="t">4.7 s</span></span>
                  <div className="ans"><span className="big" data-to="448.09" data-dec="2" data-suf=" ft">448.09 ft</span>
                    <table><tbody><tr><td>Pipe runs</td><td className="n">219</td></tr><tr><td>In metres</td><td className="n">136.6 m</td></tr></tbody></table></div>
                </div>
                <hr />
                <div className="turn">
                  <p className="msg q">What is the total estimated cost of this drawing?</p>
                  <span className="tool"><i />adds up quantities and unit costs · <span className="t">10.1 s</span></span>
                  <div className="ans"><span className="big" data-to="13550.56" data-dec="2" data-pre="$">$13,550.56</span>
                    <table><tbody><tr><td>Includes</td><td>material and labour</td></tr></tbody></table></div>
                </div>
                <p className="src">Real answers recorded during testing on 2 October 2026. Unit costs come from a sample cost table and are illustrative.</p>
              </div>
              <div>
                <p className="say">Ask in plain English. The assistant answers only from what was measured.</p>
                <p className="prose" style={{ marginTop: 14 }}>It does not look at the drawing or guess. For every question it calls a tool that reads the stored counts and lengths, and an automatic check rejects any answer whose numbers did not come from a tool. Questions that are not about quantities or cost are politely refused.</p>
              </div>
            </div>
          </section>

          <section className="run-sec" id="stage-5" aria-labelledby="h-s5">
            <Head id="h-s5" n={5} title="Export the bill of quantities" />
            <div className="exports">
              <p className="say">The finished bill of quantities is saved in the formats the industry already uses.</p>
              <ul className="files">
                <li><b>Excel</b><span>for the estimator’s spreadsheet</span></li>
                <li><b>CSV</b><span>for any other software</span></li>
                <li><b>JSON</b><span>for developers</span></li>
                <li><b>IFC</b><span>a 3D building model for BIM tools such as Revit</span></li>
              </ul>
            </div>
          </section>

          <section className="run-sec" id="result" aria-labelledby="h-result">
            <Head id="h-result" title="The result" major />
            <div className="demo">
              <Demo />
              <div>
                <p className="say">A set of drawings goes in. A priced list of materials comes out.</p>
                <ul className="gets">
                  <li>Counts of every symbol, sheet by sheet</li>
                  <li>Lengths of every pipe and duct, to scale</li>
                  <li>A cost estimate the user can question</li>
                  <li>Every number traceable to its drawing</li>
                </ul>
              </div>
            </div>
            <p className="trust">Tested on drawings the software had never seen before: it counted symbols with <b>84 %</b> accuracy and matched the true pipe lines with a score of <b>0.93</b> out of 1.</p>
            <details className="tech">
              <summary>Technical evidence for specialists</summary>
              <table className="ledger">
                <thead><tr><th scope="col">Measure</th><th scope="col">Result</th><th scope="col">Measured on</th></tr></thead>
                <tbody>
                  <tr><td>Symbol takeoff accuracy</td><td>84.11 %</td><td>6 held-out sheets, 201 symbols; 95 % CI 73.3–92.9 (baseline 44.18 %)</td></tr>
                  <tr><td>Pipe &amp; duct length-F1</td><td>0.929</td><td>44 organiser-labelled sheets, each scored on a project the model never saw</td></tr>
                  <tr><td>Locked test sheets</td><td>95.7 %</td><td>Mean length-F1 on 9 sheets held back from all tuning</td></tr>
                  <tr><td>Copilot test questions</td><td>46/46</td><td>16 answered with the exact number, 30 off-topic or injection prompts refused</td></tr>
                </tbody>
              </table>
              <p className="note">No surveyed footage exists for these drawings, so pipe results are reported as detection quality, not footage accuracy.</p>
            </details>
          </section>

          <section className="run-sec" id="screens" aria-labelledby="h-screens">
            <Head id="h-screens" title="Screens from the software" />
            <p className="prose screens-lead">Captured from the working software on 5 December 2026, running on the plumbing and electrical drawing sets shown above.</p>
            <div className="screens">
              {screens.map(([src, label, alt]) => (
                <figure key={src} className="screen">
                  <a href={src} target="_blank" rel="noreferrer"><img src={src} alt={alt} loading="lazy" width={1600} height={1000} /></a>
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="run-sec" id="use" aria-labelledby="h-use">
            <Head id="h-use" title="How to use it" />
            <ol className="steps">
              <li className="step"><h3><span>1</span>Upload</h3><p>Open the studio in a web browser and upload a drawing set as a PDF (PNG, TIFF and JPG also work, up to 500 MB). Pages are sorted and processed automatically.</p></li>
              <li className="step"><h3><span>2</span>Review</h3><p>Open the viewer to check each sheet, with detected symbols boxed and traced pipes drawn over the drawing. A sheet without a printed scale can be given one.</p></li>
              <li className="step"><h3><span>3</span>Ask</h3><p>Type a question such as “how many fire dampers?” or “what is the total cost?”. Each answer shows which tool produced the number.</p></li>
              <li className="step"><h3><span>4</span>Export</h3><p>Download the bill of quantities as Excel, CSV or JSON, or the 3D building model as an IFC file.</p></li>
            </ol>
          </section>

          <section className="run-sec" id="scope" aria-labelledby="h-scope">
            <Head id="h-scope" title="What this work covers" />
            <p className="say scope-lead">The work is the software as a whole and each of its parts, alone or in any combination.</p>
            <ul className="scope">
              {scope.map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
            </ul>
            <p className="prose scope-note">It covers the source code in whole or in part, its structure and organisation, the designed screens and output formats, and this written description, including any copy, translation, adaptation or modified version. The software works on any MEP drawing set of the same kind; the results quoted on this page were measured on the drawing sets named with them.</p>
          </section>

          <section className="run-sec" id="award" aria-labelledby="h-aw">
            <Head id="h-aw" title="Awards" />
            <div className="award">
              <figure className="a1"><img src="img/ctd-stage.jpg" alt="Team Winter Wolfs on stage at Construction Technology Day 2026 holding the AI/ML Hackathon Winner cheque" loading="lazy" /></figure>
              <figure><img src="img/college-cheque.jpg" alt="The team presenting the winner's cheque at Kongu Engineering College" loading="lazy" /></figure>
              <figure><img src="img/ctd-audience.jpg" alt="Team members in the audience at Construction Technology Day 2026" loading="lazy" /></figure>
            </div>
            <div className="award-text">
              <p className="cheque"><span className="num">₹1,00,000</span><b>Winner, AI/ML Hackathon</b></p>
              <p className="prose">Construction Technology Day 2026, organised by CTAI, the Construction Technology Alliance Institute. The challenge was to count the symbols on MEP drawings, measure the pipes and ducts, and build an assistant on top of the results. Team Winter Wolfs delivered all three as one working system.</p>
            </div>
          </section>

          <section className="run-sec" id="inventors" aria-labelledby="h-inv">
            <Head id="h-inv" title="Inventors" />
            <ul className="crew">{site.inventors.map((p) => (
              <li key={p.name}>
                {p.photo && <figure><img src={p.photo} alt={`Portrait of ${p.name}`} loading="lazy" /></figure>}
                <b>{p.name}</b>
                <span>{[p.role, p.dept].filter(Boolean).join(' · ') || 'Author · Team Winter Wolfs'}<br />Kongu Engineering College</span>
              </li>))}</ul>
          </section>

          <section className="run-sec" id="contact" aria-labelledby="h-con">
            <Head id="h-con" title="Contact" />
            <p className="prose contact-lead">For academic or research collaboration on this work, write to the team’s faculty contact at Kongu Engineering College.</p>
            <Contact />
          </section>
        </main>
        <div className="outlet" ref={outlet} aria-hidden="true">
          <Elbow />
          <span className="run steel-h" />
          <span className="flange fit-v" />
          <div className="plate"><span className="hooks" /><span className="band"><Legend name="BOQ out" detail="Excel · CSV · JSON · IFC" /></span></div>
        </div>
      </div>
      <footer className="end">
        <div className="end-grid">
          <div>
            <p className="copyr">© {site.year} Team Winter Wolfs, Kongu Engineering College. All rights reserved.{site.registration && ` Copyright registration ${site.registration}.`}</p>
            <small>Autonomous MEP AI Takeoff &amp; Copilot Studio · Team Winter Wolfs · Kongu Engineering College</small>
          </div>
          <nav aria-label="Footer"><a href="#problem">Problem</a><a href="#idea">Idea</a><a href="#method">Method</a><a href="#result">Result</a></nav>
          <nav aria-label="Footer, people"><a href="#award">Awards</a><a href="#inventors">Inventors</a><a href="#contact">Contact</a></nav>
        </div>
      </footer>
    </>
  )
}

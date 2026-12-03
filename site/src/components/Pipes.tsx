import type { ReactNode } from 'react'

export const Arrow = () => (
  <svg viewBox="0 0 40 20" aria-hidden="true"><path d="M0 7h28V0l12 10-12 10v-7H0z" fill="currentColor" /></svg>
)

/** Marker plate legend: name → detail, with a spoken separator for screen readers. */
export function Legend({ name, detail }: { name: string; detail: string }) {
  return (<>{name}<span className="sr">: </span><Arrow /> {detail}</>)
}

/** Shared SVG gradients for fittings drawn as geometry. */
export function PipeDefs() {
  const stops: [number, string][] = [[0, '#4B5158'], [.05, '#9AA0A6'], [.13, '#D4D8DB'], [.18, '#EEF0F1'], [.25, '#C4C9CD'], [.46, '#969CA2'], [.7, '#767C83'], [.87, '#5A6067'], [.95, '#6E747B'], [1, '#4B5158']]
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="g-steel-y" x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
        <linearGradient id="g-steel-x" x1="0" y1="0" x2="1" y2="0">{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
        <filter id="f-contact" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0.8" dy="2.2" stdDeviation="1.6" floodColor="#15181D" floodOpacity=".2" />
        </filter>
      </defs>
    </svg>
  )
}

/** Side-view gate valve on a horizontal pipe (drawn for OD = 10 units), with a yellow ID tag on a chain. */
export function GateValve({ id, x }: { id: string; x: string }) {
  return (
    <svg className="valve" style={{ left: x }} viewBox="0 0 44 60" aria-hidden="true">
      <g filter="url(#f-contact)">
        <rect x="1" y="21.5" width="6" height="13" rx="1" fill="url(#g-steel-y)" stroke="#4B5158" strokeWidth=".6" />
        <rect x="37" y="21.5" width="6" height="13" rx="1" fill="url(#g-steel-y)" stroke="#4B5158" strokeWidth=".6" />
        <ellipse cx="22" cy="28" rx="15.5" ry="8" fill="url(#g-steel-y)" stroke="#4B5158" strokeWidth=".6" />
        <path d="M16.5 21.5h11l-1.6-8.5h-7.8z" fill="url(#g-steel-x)" stroke="#4B5158" strokeWidth=".6" strokeLinejoin="round" />
        <rect x="21.1" y="5.5" width="1.8" height="7.5" fill="#5A6067" />
        <rect x="10" y="2.6" width="24" height="3.6" rx="1.8" fill="url(#g-steel-y)" stroke="#4B5158" strokeWidth=".6" />
      </g>
      <path d="M33.2 5.2 C35 10 34.4 30 35.2 41" fill="none" stroke="#464B53" strokeWidth=".7" strokeDasharray="1.2 .8" />
      <g transform="rotate(-4 35 47)">
        <path d="M29 41.5h12.2l2.3 5.5-2.3 5.5H29z" fill="#F2C230" stroke="#15181D" strokeWidth=".7" />
        <circle cx="40.6" cy="47" r=".9" fill="#F3F0E8" stroke="#15181D" strokeWidth=".4" />
        <text x="30.6" y="48.9" fontFamily="JetBrains Mono, monospace" fontSize="5.2" fontWeight="600" fill="#15181D">{id}</text>
      </g>
    </svg>
  )
}

/** Clevis hanger: a rod from above ending in a U that cradles the branch. */
export function Hanger({ x }: { x: string }) {
  return (
    <span className="hanger" style={{ left: x }} aria-hidden="true">
      <svg viewBox="0 0 28 44" preserveAspectRatio="none">
        <line x1="14" y1="0" x2="14" y2="27" stroke="#4B5158" strokeWidth="1.6" />
        <rect x="11" y="0" width="6" height="2" fill="#4B5158" />
        <path d="M5.5 27 V35 a8.5 8.5 0 0 0 17 0 V27 Z" fill="none" stroke="#4B5158" strokeWidth="1.6" />
        <line x1="4" y1="27" x2="24" y2="27" stroke="#4B5158" strokeWidth="1.6" />
      </svg>
    </span>
  )
}

type HeadProps = { id: string; name: string; detail: string; valve?: string; major?: boolean; children?: ReactNode }
/** Section head: socket tee off the riser, thin steel branch with hanger and end cap, marker plate hung below it. */
export function Head({ id, name, detail, valve, major }: HeadProps) {
  return (
    <div className={'head' + (major ? ' major' : '')}>
      <span className="br steel-h" aria-hidden="true" />
      <span className="cap fit-h" aria-hidden="true" />
      <span className="tee fit-v" aria-hidden="true" />
      <span className="hub fit-h" aria-hidden="true" />
      <Hanger x="calc(100% - 18%)" />
      {valve && <GateValve id={valve} x="calc(100% - 9%)" />}
      <div className="plate">
        <span className="hooks" aria-hidden="true" />
        <h2 className="band" id={id}><Legend name={name} detail={detail} /></h2>
      </div>
    </div>
  )
}

/** Long-radius 90° elbow drawn as concentric arcs (exact torus shading), OD = 10 units, R = 15. */
export function Elbow() {
  const shades = ['#4B5158', '#80868C', '#B9BEC2', '#D9DCDF', '#C4C9CD', '#A2A8AD', '#868C92', '#6E747B', '#5A6067', '#4B5158']
  const n = shades.length
  return (
    <svg className="elbow" viewBox="0 0 20 20" aria-hidden="true" filter="url(#f-contact)">
      {shades.map((c, i) => {
        const r = 20 - (i + .5) * (10 / n)
        return <path key={i} d={`M ${20 - r} 0 A ${r} ${r} 0 0 0 20 ${r}`} fill="none" stroke={c} strokeWidth={10 / n + .15} />
      })}
    </svg>
  )
}

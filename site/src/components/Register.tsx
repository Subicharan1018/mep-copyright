import { forwardRef, useImperativeHandle, useRef } from 'react'

export type RegisterHandle = { set: (v: number) => void }

/** Meter register: fixed digit cells, each a rolling strip of 0–9; unlit leading cells stay drawn. */
export const Register = forwardRef<RegisterHandle, { value: number; digits?: number; small?: boolean }>(function Register({ value, digits = 5, small }, ref) {
  const cells = useRef<(HTMLElement | null)[]>([])
  const paint = (v: number) => {
    const n = Math.round(v), str = String(n).padStart(digits, '0'), lead = String(n).length
    cells.current.forEach((el, i) => {
      if (!el) return
      el.parentElement!.classList.toggle('ghost', i < digits - lead)
      el.style.transform = `translateY(${-Number(str[i]) * 10}%)`
    })
  }
  useImperativeHandle(ref, () => ({ set: paint }))
  const str = String(Math.round(value)).padStart(digits, '0'), lead = String(Math.round(value)).length
  return (
    <div className={'reg' + (small ? ' sm' : '')} data-to={value} aria-hidden="true">
      {Array.from({ length: digits }, (_, i) => (
        <span key={i} className={i < digits - lead ? 'ghost' : ''}>
          <i ref={(el) => { cells.current[i] = el }} style={{ transform: `translateY(${-Number(str[i]) * 10}%)` }}>
            {'0123456789'.split('').map((d) => <b key={d}>{d}</b>)}
          </i>
        </span>
      ))}
    </div>
  )
})

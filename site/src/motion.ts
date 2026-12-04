import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import type { RefObject } from 'react'
import { reduced } from './lib/geom'

gsap.registerPlugin(ScrollTrigger, useGSAP)
if (import.meta.env.DEV) Object.assign(window, { __gsap: gsap, __st: ScrollTrigger })

const EASE = 'expo.out'

/** Roll a meter register (DOM built by <Register>) to v. */
export function paintReg(reg: Element, v: number) {
  const cells = [...reg.querySelectorAll<HTMLElement>('span')]
  const n = Math.round(v), str = String(n).padStart(cells.length, '0'), lead = String(n).length
  cells.forEach((s, i) => { s.classList.toggle('ghost', i < cells.length - lead); (s.firstElementChild as HTMLElement).style.transform = `translateY(${-Number(str[i]) * 10}%)` })
}

/**
 * Motion thesis: the line is drafted as you read.
 * - the riser draws down the page with the scroll (scrubbed clip);
 * - each section's branch is drafted left to right, then its plate settles onto its hooks;
 * - supporting moments show the product's own work: a pulse runs the station line PDF → BOQ,
 *   meters roll, detection boxes stamp, the Copilot runs its tool before the answer counts up.
 * Everything is visible by default; initial states are set only here, and only without reduced motion.
 */
export function useSiteMotion(page: RefObject<HTMLDivElement | null>) {
  useGSAP(() => {
    const root = page.current
    if (!root || reduced()) return
    const q = gsap.utils.selector(root)

    // riser: drawn down to just below the reading line
    const riser = q('.riser')[0] as HTMLElement | undefined
    if (riser) {
      const draw = () => {
        const r = riser.getBoundingClientRect(), reach = window.innerHeight * 0.82 - r.top
        const hidden = Math.max(0, r.height - Math.max(0, reach))
        riser.style.clipPath = `inset(0 -40px ${hidden}px -40px)`
      }
      ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', onUpdate: draw, onRefresh: draw })
      draw()
    }

    // section heads: branch drafted, fittings appear, plate settles
    q('.head').forEach((head) => {
      const h = gsap.utils.selector(head)
      const tl = gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 82%', once: true } })
      tl.from(h('.tee, .hub'), { autoAlpha: 0, duration: .25, ease: 'power1.out' })
        .from(h('.br'), { scaleX: 0, transformOrigin: '0 50%', duration: .8, ease: 'power3.inOut' }, '<.05')
        .from(h('.cap, .hanger, .valve'), { autoAlpha: 0, duration: .3, stagger: .08, ease: 'power1.out' }, '-=.25')
        .from(h('.plate'), { y: -16, autoAlpha: 0, duration: .6, ease: EASE }, '-=.45')
        .from(h('.plate .band'), { rotation: -1.6, transformOrigin: '20% 0', duration: .9, ease: 'elastic.out(1,.55)' }, '<')
    })

    // stations: a pulse runs the line PDF → BOQ and lights each station as it passes
    const stations = q('.stations')[0] as HTMLElement | undefined
    const pulse = q('.stations .pulse')[0] as HTMLElement | undefined
    if (stations && pulse && getComputedStyle(pulse).display !== 'none') {
      const items = gsap.utils.toArray<HTMLElement>(stations.querySelectorAll('.st'))
      gsap.set(items, { opacity: .35 })
      const tl = gsap.timeline({ scrollTrigger: { trigger: stations, start: 'top 75%', once: true } })
      tl.fromTo(pulse, { left: '0%', autoAlpha: 1 }, { left: '100%', duration: 2.4, ease: 'none' })
      items.forEach((el, i) => tl.to(el, { opacity: 1, duration: .35, ease: 'power1.out' }, (i / items.length) * 2.4))
      tl.to(pulse, { autoAlpha: 0, duration: .3 })
    }

    // meters roll up when they come into view
    q('.problem-counts .reg').forEach((reg) => {
      const to = Number((reg as HTMLElement).dataset.to), st = { v: 0 }
      paintReg(reg, 0)
      gsap.to(st, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => paintReg(reg, st.v), scrollTrigger: { trigger: reg, start: 'top 85%', once: true } })
    })

    // detections stamp onto the sheet
    const boxes = q('.symsheet .box')
    if (boxes.length) gsap.from(boxes, { autoAlpha: 0, scale: 1.8, transformOrigin: '50% 50%', duration: .3, ease: 'power3.out', stagger: { amount: 1.2, from: 'random' }, scrollTrigger: { trigger: q('.symsheet')[0], start: 'top 75%', once: true } })

    // copilot: question, tool running, answer counts up
    const chat = q('.chat')[0] as HTMLElement | undefined
    if (chat) {
      const c = gsap.utils.selector(chat)
      const tl = gsap.timeline({ scrollTrigger: { trigger: chat, start: 'top 70%', once: true } })
      c('.turn').forEach((turn, i) => {
        const t = gsap.utils.selector(turn)
        const chip = t('.tool .t')[0] as HTMLElement, big = t('.big')[0] as HTMLElement
        const final = chip.textContent ?? '', to = Number(big.dataset.to), dec = Number(big.dataset.dec ?? 0), pre = big.dataset.pre ?? '', suf = big.dataset.suf ?? ''
        const st = { v: 0 }
        const show = (v: number) => { big.textContent = pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf }
        tl.from(t('.msg'), { y: 10, autoAlpha: 0, duration: .45, ease: EASE }, i ? '+=.3' : 0)
          .from(t('.tool'), { autoAlpha: 0, duration: .25, onStart: () => { chip.textContent = 'running…'; turn.classList.add('busy') } }, '+=.15')
          .from(t('.ans'), { autoAlpha: 0, y: 8, duration: .4, ease: EASE, onStart: () => { chip.textContent = final; turn.classList.remove('busy') } }, '+=.9')
          .to(st, { v: to, duration: 1.1, ease: 'power2.out', onUpdate: () => show(st.v), onComplete: () => show(to) }, '<')
      })
      tl.from(c('.src'), { autoAlpha: 0, duration: .4 })
    }

    // award: photographs develop from the top (clip reveal), once
    q('.award figure').forEach((fig, i) => gsap.from(fig, { clipPath: 'inset(0 0 100% 0)', duration: 1, delay: i * .12, ease: 'power3.inOut', scrollTrigger: { trigger: fig, start: 'top 85%', once: true } }))

    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
  }, { scope: page })
}

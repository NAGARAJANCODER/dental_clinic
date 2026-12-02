import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'
import Cutout from './ui/Cutout'

const pieces = [
  { text: 'Gentle care' },
  { cutout: 'brushes', w: 'w-[1.9em]' },
  { text: 'for every smile' },
  { cutout: 'chair', w: 'w-[2.3em]' },
  { text: 'Cleaner, brighter teeth' },
  { cutout: 'dentist-tools', w: 'w-[1.9em]' },
]

function Row({ hidden }) {
  return (
    <div className="flex shrink-0 items-center gap-[0.45em] pr-[0.45em]" aria-hidden={hidden || undefined}>
      {pieces.map((p, i) =>
        p.text ? (
          <span key={i} className="whitespace-nowrap">
            {p.text}
          </span>
        ) : (
          <Cutout key={i} name={p.cutout} alt="" className={`block ${p.w}`} imgClassName="marquee-cutout w-full" />
        ),
      )}
    </div>
  )
}

/** The signature move: one line of large type, moving edge to edge; scroll speed pushes it along. */
export default function Marquee() {
  const ref = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const loop = gsap.to(track.current, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
      gsap.to('.marquee-cutout', { rotate: 6, yPercent: -6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4 })
      let dir = 1
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity()
          if (Math.abs(v) > 20) dir = v > 0 ? 1 : -1
          gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 6)), duration: 0.25, overwrite: true })
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, overwrite: false })
        },
      })
      const el = ref.current
      const pause = () => gsap.to(loop, { timeScale: 0, duration: 0.6, overwrite: true })
      const play = () => gsap.to(loop, { timeScale: dir, duration: 0.6, overwrite: true })
      el.addEventListener('mouseenter', pause)
      el.addEventListener('mouseleave', play)
      return () => {
        el.removeEventListener('mouseenter', pause)
        el.removeEventListener('mouseleave', play)
      }
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="overflow-hidden bg-paper py-[clamp(3rem,7vw,7rem)]">
      <p className="sr-only">Gentle care for every smile. Cleaner, brighter teeth.</p>
      <div
        ref={track}
        className="flex w-max items-center font-display text-[clamp(4rem,11vw,11.5rem)] leading-none font-light tracking-[-0.04em] text-ink"
        aria-hidden="true"
      >
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}

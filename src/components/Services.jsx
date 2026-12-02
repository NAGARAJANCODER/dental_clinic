import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Clock } from 'lucide-react'
import { services } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { useBooking } from '../lib/booking'
import { gsap, scrollToTarget } from '../lib/motion'
import Button from './ui/Button'
import Modal from './ui/Modal'

export default function Services() {
  const ref = useRef(null)
  useReveal(ref)
  const [selected, setSelected] = useState(null)
  const [hover, setHover] = useState(null)
  const listRef = useRef(null)
  const previewRef = useRef(null)

  // The preview eases after the cursor and fades in only while a row is hovered
  useLayoutEffect(() => {
    const el = previewRef.current
    const list = listRef.current
    if (!el || !list || !window.matchMedia('(pointer: fine)').matches) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const move = (e) => {
      xTo(e.clientX + 32)
      yTo(e.clientY - el.offsetHeight / 2)
    }
    list.addEventListener('mousemove', move)
    return () => list.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    gsap.to(previewRef.current, { autoAlpha: hover === null ? 0 : 1, scale: hover === null ? 0.92 : 1, duration: 0.4, ease: 'power3.out' })
  }, [hover])
  const close = useCallback(() => setSelected(null), [])
  const { setService } = useBooking()

  const book = (title) => {
    setService(title)
    setSelected(null)
    setTimeout(() => scrollToTarget('#appointment'), 350)
  }

  return (
    <section id="services" ref={ref} aria-labelledby="services-title" className="section-y frame bg-white">
      <div className="grid-12 items-end gap-y-6">
        <h2 id="services-title" className="t-head col-span-12 lg:col-span-7" data-split>
          Treatments
        </h2>
      </div>

      <ul ref={listRef} className="mt-[clamp(3rem,6vw,5rem)]" onMouseLeave={() => setHover(null)}>
        {services.map((s, i) => (
          <li key={s.id} data-reveal>
            <button
              onClick={() => setSelected(s)}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(null)}
              className={`group grid w-full grid-cols-[4rem_1fr] items-center gap-x-5 gap-y-0.5 rounded-[10px] px-0 py-5 text-left transition-[background-color,padding] duration-500 ease-(--ease-out-soft) hover:bg-paper md:grid-cols-12 md:gap-x-[var(--gap)] md:py-7 md:hover:px-6`}
              aria-label={`${s.title}: learn more`}
            >
              <img src={s.image} alt="" loading="lazy" className="row-span-2 aspect-square w-full rounded-[8px] object-cover md:hidden" />
              <span className="t-sub md:col-span-9">{s.title}</span>
              <span className="text-[0.95rem] text-ink/70 md:hidden">{s.duration}</span>
              <span className="hidden items-center justify-end gap-3 text-[0.95rem] font-medium md:col-span-3 md:flex">
                <span className="text-ink/70">{s.duration}</span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-stone transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview (fine pointers only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 hidden aspect-[4/5] w-[min(22vw,320px)] overflow-hidden rounded-[10px] opacity-0 [@media(pointer:fine)]:md:block"
      >
        {services.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt=""
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-(--ease-out-soft) ${
              hover === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
            }`}
          />
        ))}
      </div>

      <div className="grid-12 mt-[clamp(3rem,6vw,5rem)] items-end gap-y-8">
        <div className="col-span-12" data-reveal>
          <Button href="#appointment">
            Book a consultation <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      <Modal open={!!selected} onClose={close} labelledBy="service-modal-title">
        {selected && (
          <div className="grid md:grid-cols-[1fr_1.1fr]">
            <div className="aspect-[4/3] md:aspect-auto md:h-full">
              <img src={selected.image} alt={selected.alt} className="h-full w-full object-cover" />
            </div>
            <div className="p-7 sm:p-10">
              <h3 id="service-modal-title" className="t-sub">
                {selected.title}
              </h3>
              <p className="mt-4 text-ink/85">{selected.short}</p>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.95rem] font-semibold">
                <Clock className="size-4 text-accent" /> {selected.duration}
              </p>
              <ul className="mt-6 space-y-3">
                {selected.details.map((d) => (
                  <li key={d} className="flex gap-3 text-ink/90">
                    <Check className="mt-1 size-5 shrink-0 text-accent" />
                    {d}
                  </li>
                ))}
              </ul>
              <Button className="mt-8 w-full sm:w-auto" onClick={() => book(selected.title)}>
                Book this treatment <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}

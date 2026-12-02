import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion, getLenis } from '../lib/motion'
import Cutout from './ui/Cutout'

const reasons = [
  {
    title: 'Experienced Dentists',
    text: 'Qualified clinicians who keep training in the latest techniques, so you get care you can rely on.',
    cutout: 'dentist-tools',
    alt: 'Dentist in a mask holding a mirror and probe',
    size: 'w-[92%] lg:w-[86%]',
  },
  {
    title: 'Modern Equipment',
    text: 'Digital imaging, magnification and gentle instruments for accurate diagnosis and comfortable treatment.',
    cutout: 'chair',
    alt: 'Modern dental chair with its instrument unit',
    size: 'w-[100%] lg:w-[96%]',
  },
  {
    title: 'Hygienic Treatment Rooms',
    text: 'Strict sterilisation, single-use disposables and rooms cleaned and reset after every patient.',
    cutout: 'brushes',
    alt: 'Bamboo toothbrushes in a clear glass jar beside eucalyptus',
    size: 'w-[92%] lg:w-[84%]',
  },
  {
    title: 'Personalised Dental Care',
    text: 'A plan built around you, with clear options, transparent costs and never any pressure.',
    cutout: 'consult',
    alt: 'Dentist talking a patient through her treatment plan',
    size: 'w-[100%] lg:w-[92%]',
  },
]

export default function WhyChooseUs() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const [reduced] = useState(() => prefersReducedMotion())
  const activeRef = useRef(0)

  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      const figs = gsap.utils.toArray('[data-why-cutout]')
      gsap.set(figs, { autoAlpha: 0, yPercent: 22, rotate: 5 })
      gsap.set(figs[0], { autoAlpha: 1, yPercent: 0, rotate: 0 })

      const show = (i) => {
        const prev = activeRef.current
        if (i === prev) return
        const down = i > prev
        gsap.to(figs[prev], { autoAlpha: 0, yPercent: down ? -14 : 22, rotate: down ? -5 : 5, duration: 0.7, ease: 'power3.in', overwrite: true })
        gsap.fromTo(
          figs[i],
          { autoAlpha: 0, yPercent: down ? 22 : -14, rotate: down ? 5 : -5 },
          { autoAlpha: 1, yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', delay: 0.15, overwrite: true },
        )
        activeRef.current = i
        setActive(i)
      }

      ScrollTrigger.create({
        trigger: '[data-why-track]',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => show(Math.min(reasons.length - 1, Math.floor(self.progress * reasons.length))),
      })

    }, ref)
    return () => ctx.revert()
  }, [reduced])

  // Clicking a reason scrolls to its step of the scene
  const jump = (i) => {
    const track = ref.current.querySelector('[data-why-track]')
    const top = track.getBoundingClientRect().top + window.scrollY
    const y = top + ((i + 0.5) / reasons.length) * (track.offsetHeight - window.innerHeight)
    const lenis = getLenis()
    lenis ? lenis.scrollTo(y, { duration: 1 }) : window.scrollTo({ top: y, behavior: 'smooth' })
  }

  if (reduced) {
    return (
      <section ref={ref} aria-labelledby="why-title" className="section-y frame bg-paper">
        <h2 id="why-title" className="t-head">Why Patients Trust Us</h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-2">
          {reasons.map((r) => (
            <li key={r.title} className="grid grid-cols-[8rem_1fr] items-center gap-6 rounded-[10px] bg-mist/60 p-6">
              <Cutout name={r.cutout} alt={r.alt} imgClassName="w-full" />
              <div>
                <h3 className="t-sub">{r.title}</h3>
                
              </div>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  return (
    <section ref={ref} aria-labelledby="why-title" className="relative bg-paper">
      <div data-why-track className="relative h-[300vh]">
        <div className="sticky top-0 grid h-svh grid-rows-[auto_1fr] overflow-hidden lg:grid-cols-12 lg:grid-rows-1">
          {/* Statements */}
          <div className="frame flex flex-col justify-center pt-24 pb-6 lg:col-span-6 lg:pt-0 lg:pb-0">
            <h2 id="why-title" className="t-head">
              Why Patients Trust Us
            </h2>
            <ol className="mt-[clamp(1.5rem,5vh,3.5rem)] space-y-[clamp(0.2rem,1vh,0.6rem)]">
              {reasons.map((r, i) => (
                <li key={r.title}>
                  <button
                    onClick={() => jump(i)}
                    aria-current={active === i ? 'step' : undefined}
                    className="group flex items-center gap-4 text-left"
                  >
                    <span
                      className={`size-2.5 shrink-0 rounded-full bg-accent transition-transform duration-500 ease-(--ease-out-soft) ${
                        active === i ? 'scale-100' : 'scale-0'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-display text-[clamp(1.45rem,2.75vw,3rem)] leading-[1.15] whitespace-nowrap tracking-[-0.03em] transition-[font-weight,transform] duration-500 ${
                        active === i ? 'font-normal' : 'font-thin group-hover:font-light'
                      }`}
                    >
                      {r.title}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* Colour field with the PNG cut-outs */}
          <div className="relative mx-[var(--m)] mb-[var(--m)] overflow-hidden rounded-[10px] bg-mist lg:col-span-6 lg:my-[var(--m)] lg:mr-[var(--m)] lg:ml-0">
            <div className="absolute inset-0">
              {reasons.map((r, i) => (
                <div key={r.title} data-why-cutout className="absolute inset-x-0 bottom-0 flex justify-center" aria-hidden={active !== i}>
                  <Cutout
                    name={r.cutout}
                    alt={r.alt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={`block max-h-[92%] ${r.size}`}
                    imgClassName="mx-auto max-h-[62svh] w-auto object-contain object-bottom lg:max-h-[78svh]"
                  />
                </div>
              ))}
            </div>
            <p className="absolute top-5 left-6 text-[0.875rem] font-medium text-ink">{reasons[active].title}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

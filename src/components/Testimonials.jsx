import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '../data/site'
import { useReveal } from '../hooks/useReveal'

export default function Testimonials() {
  const ref = useRef(null)
  useReveal(ref)
  const [i, setI] = useState(0)
  const t = testimonials[i]

  return (
    <section ref={ref} aria-labelledby="reviews-title" className="section-y frame bg-paper">
      <div className="grid-12 gap-y-10">
        <div className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-2">
          <div className="aspect-[3/4] overflow-hidden rounded-[10px] bg-stone md:max-h-[70svh]" data-clip>
            <img src="/images/gallery-3.webp" alt="Calm, light treatment room with an aqua chair" loading="lazy" className="h-[115%] w-full object-cover" data-parallax="0.12" />
          </div>
        </div>

        <div className="col-span-12 md:col-span-7 md:pt-[120px] lg:col-span-6 lg:col-start-7">
          <h2 id="reviews-title" className="t-small font-semibold tracking-normal text-ink" data-reveal>
            Patient stories
          </h2>
          <div className="relative mt-6 min-h-[13em]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex gap-1 text-accent" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="size-5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-6 max-w-[42ch] font-display text-[clamp(1.35rem,1rem+1.2vw,2.2rem)] leading-[1.25] font-light tracking-[-0.02em]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-ink/75">, {t.treatment}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Choose a review" data-reveal>
            {testimonials.map((r, k) => (
              <button
                key={r.name}
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                className={`btn !h-11 !px-5 !text-[0.9375rem] ${k === i ? 'btn-ink' : 'btn-light'}`}
              >
                {r.name.replace('Sample Patient ', '')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

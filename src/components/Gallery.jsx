import { useLayoutEffect, useRef } from 'react'
import { gallery } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { gsap, Draggable, prefersReducedMotion } from '../lib/motion'

function Img({ src, alt, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-[10px] bg-stone ${className}`}>
      <img src={src} alt={alt} loading="lazy" draggable="false" className="h-full w-full object-cover transition-transform duration-700 ease-(--ease-out-soft) hover:scale-[1.03]" />
    </div>
  )
}

/** A row of mixed modules that runs off both edges; drag it, flick it, or scroll it sideways. */
export default function Gallery() {
  const ref = useRef(null)
  const rowRef = useRef(null)
  const trackRef = useRef(null)
  useReveal(ref)

  useLayoutEffect(() => {
    const row = rowRef.current
    const track = trackRef.current
    let drag
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion()) {
        gsap.from(track.children, {
          x: 120,
          autoAlpha: 0,
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: row, start: 'top 85%', once: true },
        })
      }
      ;[drag] = Draggable.create(track, {
        type: 'x',
        inertia: true,
        edgeResistance: 0.85,
        bounds: row,
        cursor: 'grab',
        activeCursor: 'grabbing',
        dragClickables: true,
        allowNativeTouchScrolling: true,
        onPress() {
          this.applyBounds({ minX: Math.min(0, row.clientWidth - track.scrollWidth), maxX: 0 })
        },
      })
    }, ref)
    // Horizontal trackpad / shift+wheel moves the row too
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      const minX = Math.min(0, row.clientWidth - track.scrollWidth)
      const x = gsap.utils.clamp(minX, 0, (gsap.getProperty(track, 'x') || 0) - e.deltaX)
      gsap.to(track, { x, duration: 0.5, ease: 'power3.out', onUpdate: () => drag?.update() })
    }
    row.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      row.removeEventListener('wheel', onWheel)
      ctx.revert()
    }
  }, [])

  // Keyboard: arrow keys move the row by one module
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const row = rowRef.current
    const track = trackRef.current
    const minX = Math.min(0, row.clientWidth - track.scrollWidth)
    const step = row.clientWidth * 0.45 * (e.key === 'ArrowRight' ? -1 : 1)
    gsap.to(track, { x: gsap.utils.clamp(minX, 0, (gsap.getProperty(track, 'x') || 0) + step), duration: 0.8, ease: 'expo.out' })
  }

  return (
    <section id="gallery" ref={ref} aria-labelledby="gallery-title" className="section-y bg-paper">
      <div className="frame flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h2 id="gallery-title" className="t-head" data-split>
          Inside the Clinic
        </h2>
        <p className="t-small shrink-0 pb-2 text-ink/75" data-reveal>
          Drag to explore
        </p>
      </div>

      <div
        ref={rowRef}
        className="mt-10 overflow-hidden pl-[var(--m)] focus-visible:outline-offset-[-4px]"
        tabIndex={0}
        role="region"
        aria-label="Clinic photographs, use the arrow keys to move"
        onKeyDown={onKey}
      >
        <div ref={trackRef} className="flex h-[62svh] max-h-[680px] min-h-[380px] w-max gap-3 pr-[var(--m)] will-change-transform">
          {gallery.map((g, i) =>
            g.pair ? (
              <div key={i} className="flex h-full w-[64vw] flex-col gap-3 sm:w-[30vw] lg:w-[24vw]">
                {g.pair.map((p) => (
                  <Img key={p.src} src={p.src} alt={p.alt} className="min-h-0 flex-1" />
                ))}
              </div>
            ) : (
              <Img
                key={g.src}
                src={g.src}
                alt={g.alt}
                className={`h-full shrink-0 ${g.shape === 'tall' ? 'w-[72vw] sm:w-[34vw] lg:w-[26vw]' : 'w-[88vw] sm:w-[56vw] lg:w-[46vw]'}`}
              />
            ),
          )}
        </div>
      </div>
    </section>
  )
}

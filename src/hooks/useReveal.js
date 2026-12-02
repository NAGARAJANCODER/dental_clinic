import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from '../lib/motion'

/**
 * Section motion, scoped to a section ref. Nothing is hidden by CSS, so content
 * stays visible if scripts fail or motion is reduced.
 *  [data-split]           headline: lines rise out of a mask, one after another
 *  [data-reveal]          fades and rises in, staggered as it enters
 *  [data-clip]            picture: unmasks from the bottom while the photo settles
 *  [data-parallax="0.15"] vertical drift while it passes (value = strength)
 *  [data-cutout]          PNG cut-out: rises in, then floats against the scroll
 */
export function useReveal(scope) {
  useLayoutEffect(() => {
    if (!scope.current || prefersReducedMotion()) return
    const small = window.matchMedia('(max-width: 767px)').matches
    const splits = []

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-split]').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line-inner', autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.15,
              ease: 'expo.out',
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              onComplete: () => self.revert(),
            }),
        })
        splits.push(split)
      })

      const items = gsap.utils.toArray('[data-reveal]')
      gsap.set(items, { autoAlpha: 0, y: 30 })
      ScrollTrigger.batch(items, {
        start: 'top 90%',
        once: true,
        interval: 0.1,
        onEnter: (batch) =>
          gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      })

      gsap.utils.toArray('[data-clip]').forEach((el) => {
        const img = el.querySelector('img')
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out' })
        if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0)
      })

      if (!small) {
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          const k = parseFloat(el.dataset.parallax) || 0.1
          gsap.fromTo(
            el,
            { yPercent: -k * 50 },
            {
              yPercent: k * 50,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      }

      gsap.utils.toArray('[data-cutout]').forEach((el) => {
        gsap.from(el, {
          yPercent: 18,
          autoAlpha: 0,
          rotate: parseFloat(el.dataset.cutout) || 0,
          duration: 1.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
        gsap.to(el.querySelector('img') || el, {
          yPercent: small ? -4 : -10,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        })
      })
    }, scope)

    return () => {
      ctx.revert()
      splits.forEach((s) => s.revert())
    }
  }, [scope])
}

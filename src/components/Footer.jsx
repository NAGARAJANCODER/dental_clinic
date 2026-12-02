import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { clinic, navLinks } from '../data/site'
import { whatsappLink } from '../lib/submit'

/** A quiet close: links on top, the name across the full width below. */
export default function Footer() {
  const wordRef = useRef(null)
  const footRef = useRef(null)
  const year = new Date().getFullYear()

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-foot-inner]',
        { yPercent: -30 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: footRef.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
      )
    }, footRef)
    return () => ctx.revert()
  }, [])

  // Fit the wordmark from margin to margin on one line
  useLayoutEffect(() => {
    const el = wordRef.current
    const fit = () => {
      el.style.fontSize = '100px'
      el.style.fontSize = `${Math.floor((100 * el.parentElement.clientWidth) / el.scrollWidth) - 1}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    scrollToTarget(href)
  }
  const socials = [
    { name: 'Instagram', href: clinic.social.instagram },
    { name: 'Facebook', href: clinic.social.facebook },
    { name: 'WhatsApp', href: whatsappLink() },
  ]

  return (
    <footer ref={footRef} className="relative z-0 overflow-hidden bg-stone">
      <div data-foot-inner className="grid min-h-[80svh] grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto] pt-[clamp(2.5rem,6vw,5rem)]">
        <div className="frame flex flex-col justify-between gap-8 text-[0.95rem] md:flex-row">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.slice(1).map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => go(e, l.href)} className="link">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" className="link">{s.name}</a>
              </li>
            ))}
            <li>
              <a href={clinic.phoneHref} className="link">{clinic.phone}</a>
            </li>
          </ul>
        </div>

        <div />

        <div className="frame pb-5">
          <div className="overflow-hidden">
            <p ref={wordRef} aria-hidden="true" className="inline-block font-display leading-[0.8] font-thin tracking-[-0.05em] whitespace-nowrap text-ink select-none">
              {clinic.name}
            </p>
          </div>
          <div className="t-small mt-4 flex flex-col justify-between gap-1 text-ink/70 md:flex-row">
            <p>© {year} {clinic.name} {clinic.suffix}</p>
            <p>Photography: Unsplash (placeholders)</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

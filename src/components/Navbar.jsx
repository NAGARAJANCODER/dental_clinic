import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { clinic, navLinks } from '../data/site'
import { lockScroll, scrollToTarget } from '../lib/motion'
import { useOpenStatus } from '../hooks/useOpenStatus'
import Logo from './ui/Logo'
import Button from './ui/Button'

const ease = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('#home')
  const status = useOpenStatus()

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const heroEnd = (document.querySelector('#about')?.offsetTop ?? window.innerHeight) - 120
      setSolid(y > heroEnd)
      setHidden(y > heroEnd && y > last + 4)
      if (y < last - 4) setHidden(false)
      last = y
      // Active section = the last section whose top has passed the middle of the screen
      const mid = y + window.innerHeight * 0.45
      let current = '#home'
      for (const l of navLinks) {
        const el = document.querySelector(l.href)
        if (el && el.getBoundingClientRect().top + y <= mid) current = l.href
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToTarget(href), open ? 350 : 0)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-(--ease-out-soft) ${
          solid ? 'bg-paper' : 'bg-transparent'
        } ${hidden && !open ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <nav aria-label="Main" className="frame flex h-[76px] items-center justify-between gap-6">
          <a href="#home" onClick={(e) => go(e, '#home')} aria-label={`${clinic.name} ${clinic.suffix}, back to top`}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.slice(1).map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  aria-current={active === l.href ? 'true' : undefined}
                  className="link text-[0.95rem] font-medium"
                 
                >
                  {l.label}
                  {active === l.href && (
                    <motion.span layoutId="nav-dot" className="absolute -bottom-3 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 text-[0.875rem] font-medium xl:flex">
              <span className={`size-2 rounded-full ${status.open ? 'bg-accent' : 'bg-muted'}`} aria-hidden="true" />
              {status.text}
            </span>
            <span className="hidden sm:block">
              <Button href="#appointment" className="!h-12 !px-6">
                Book a visit
              </Button>
            </span>
            <button
              className="text-[0.95rem] font-semibold lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-stone pt-28 pb-10 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="frame">
              {navLinks.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className={`block py-1 font-display text-[clamp(2.6rem,12vw,4.5rem)] leading-[1.05] font-light tracking-[-0.03em] ${
                      active === l.href ? 'text-accent' : 'text-ink'
                    }`}
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '105%' }}
                    transition={{ duration: 0.8, ease, delay: 0.12 + i * 0.05 }}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="frame flex flex-col gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.45 }}
            >
              <p className="flex items-center gap-2 text-[0.95rem] font-medium">
                <span className={`size-2 rounded-full ${status.open ? 'bg-accent' : 'bg-muted'}`} aria-hidden="true" />
                {status.text}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a href={clinic.phoneHref} className="btn btn-light">Call us</a>
                <a href="#appointment" onClick={(e) => go(e, '#appointment')} className="btn btn-primary">Book a visit</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

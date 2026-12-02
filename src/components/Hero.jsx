import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion, scrollToTarget } from '../lib/motion'

const MEDIA = {
  desktop: { video: '/video/hero-desktop.mp4', poster: '/video/hero-poster.jpg' },
  portrait: { video: '/video/hero-mobile.mp4', poster: '/video/hero-poster-mobile.jpg' },
}

/** Static poster instead of scrubbing: reduced motion, data saver, or very slow connections. */
function shouldUseStatic() {
  if (prefersReducedMotion()) return true
  const c = navigator.connection
  return Boolean(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')))
}

export default function Hero() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const titleRef = useRef(null)
  const copyRef = useRef(null)
  const progressRef = useRef(null)
  const [mode, setMode] = useState('loading') // loading | ready | static
  const [portrait] = useState(() => window.matchMedia('(max-aspect-ratio: 1/1)').matches)
  const media = portrait ? MEDIA.portrait : MEDIA.desktop

  useLayoutEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    const reduced = prefersReducedMotion()
    let split

    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.from('[data-hero-in]', { y: 24, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08, delay: 0.35 })
    }, section)
    if (!reduced) {
      document.fonts?.ready.then(() => {
        if (!titleRef.current) return
        split = SplitText.create(titleRef.current, { type: 'lines', mask: 'lines' })
        gsap.from(split.lines, { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: 0.15, onComplete: () => split.revert() })
      })
    }

    if (shouldUseStatic()) {
      setMode('static')
      return () => {
        ctx.revert()
        split?.revert()
      }
    }

    let objectUrl = null
    let disposed = false
    let target = 0
    let current = 0
    let ready = false
    const abort = new AbortController()

    const onReady = () => {
      if (ready || disposed) return
      ready = true
      // iOS Safari only paints seeked frames after the video has been "played" once.
      const p = video.play()
      if (p && p.then) p.then(() => video.pause()).catch(() => {})
      else video.pause()
      video.currentTime = 0
      setMode('ready')
    }
    const onError = () => !disposed && setMode('static')
    video.addEventListener('loadeddata', onReady)
    video.addEventListener('error', onError)

    // Fully buffer the clip in memory so every seek is local and instant.
    fetch(media.video, { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw new Error('video fetch failed')
        return r.blob()
      })
      .then((blob) => {
        if (disposed) return
        objectUrl = URL.createObjectURL(blob)
        video.src = objectUrl
        video.load()
      })
      .catch(() => {
        if (disposed) return
        video.preload = 'auto'
        video.src = media.video
        video.load()
      })

    const distance = () => window.innerHeight * (portrait ? 3 : 4.5)

    // Copy and title step aside near the end so the final frame (the smile) has the stage.
    // Driven by the pin's own trigger: a second trigger on a pinned element would start after the pin.
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
    tl.to(copyRef.current, { autoAlpha: 0, y: 30, duration: 0.14, ease: 'power1.in' }, 0.66)
      .to(titleRef.current, { autoAlpha: 0, y: 40, duration: 0.18, ease: 'power2.in' }, 0.68)
      .to(section.querySelectorAll('[data-hero-wash]'), { opacity: 0, duration: 0.2 }, 0.74)
      .set({}, {}, 1)

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${distance()}`,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      animation: tl,
      scrub: 1.2,
      onUpdate: (self) => {
        target = self.progress
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`
      },
    })

    // Ease the video toward the scroll position each frame; skip while a seek is in flight.
    const tick = () => {
      if (!ready || !video.duration) return
      current += (target - current) * 0.07
      if (Math.abs(target - current) < 0.0004) current = target
      const t = current * (video.duration - 0.04)
      if (!video.seeking && Math.abs(video.currentTime - t) > 0.008) video.currentTime = t
    }
    gsap.ticker.add(tick)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)

    return () => {
      disposed = true
      abort.abort()
      gsap.ticker.remove(tick)
      window.removeEventListener('load', refresh)
      video.removeEventListener('loadeddata', onReady)
      video.removeEventListener('error', onError)
      st.kill()
      tl.kill()
      ctx.revert()
      split?.revert()
      video.removeAttribute('src')
      video.load()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [media.video, portrait])

  const isStatic = mode === 'static'
  const pos = portrait ? 'object-[50%_30%]' : 'object-center'

  return (
    <section id="home" ref={sectionRef} aria-labelledby="hero-title" className="relative h-svh min-h-[600px] overflow-hidden bg-stone">
      <img
        src={media.poster}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover saturate-[0.72] transition-opacity duration-700 ${pos} ${
          mode === 'ready' ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {!isStatic && (
        <video
          ref={videoRef}
          poster={media.poster}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          className={`absolute inset-0 h-full w-full object-cover saturate-[0.72] transition-opacity duration-700 ${pos} ${
            mode === 'ready' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Scrims under the nav and the text only taste-skill-ignore */}
      <div
        aria-hidden="true"
        data-hero-wash
        className="absolute inset-x-0 bottom-0 h-[64%] lg:h-[46%]"
        style={{ background: 'linear-gradient(0deg, rgb(246 245 242 / 0.96) 0%, rgb(246 245 242 / 0.8) 45%, rgb(246 245 242 / 0) 100%)' }} // taste-skill-ignore: text scrim over video
      />
      <div
        aria-hidden="true"
        data-hero-wash
        className="absolute inset-x-0 top-0 h-36 lg:h-40"
        style={{ background: 'linear-gradient(180deg, rgb(246 245 242 / 0.9) 0%, rgb(246 245 242 / 0) 100%)' }} // taste-skill-ignore: text scrim over video
      />

      {/* Bottom band: headline left, promise and actions right */}
      <div className="frame absolute inset-x-0 bottom-0 z-10 pb-[clamp(1.5rem,4.5vh,3.25rem)]">
        <div className="grid-12 items-end gap-y-6">
          <h1
            id="hero-title"
            ref={titleRef}
            className="col-span-12 text-[clamp(2.9rem,6.4vw,7.25rem)] leading-[0.95] font-medium tracking-[-0.045em] text-ink lg:col-span-7"
          >
            Your smile,
            <br />
            <span className="text-accent">our priority.</span>
          </h1>

          <div ref={copyRef} className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pb-[0.6em]">
            <p className="max-w-[26rem] text-balance text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.45] text-ink" data-hero-in>
              Gentle, modern dental care for the whole family.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4" data-hero-in>
              <Button href="#appointment">
                Book Appointment <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget('#services')
                }}
                className="link text-ink"
              >
                Our Treatments <ArrowDownRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {!isStatic && (
        <div className="absolute inset-x-0 bottom-0 z-20 h-[3px]" aria-hidden="true">
          <div ref={progressRef} className="h-full origin-left scale-x-0 bg-accent" />
        </div>
      )}
    </section>
  )
}

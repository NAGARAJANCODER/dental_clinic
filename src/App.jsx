import { useEffect } from 'react'
import { initSmoothScroll, ScrollTrigger } from './lib/motion'
import { BookingProvider } from './lib/booking'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Doctors from './components/Doctors'
import Gallery from './components/Gallery'
import Appointment from './components/Appointment'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const destroy = initSmoothScroll()
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      window.removeEventListener('load', onLoad)
      destroy()
    }
  }, [])

  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10 bg-paper">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <WhyChooseUs />
        <Doctors />
        <Gallery />
        <Appointment />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </BookingProvider>
  )
}

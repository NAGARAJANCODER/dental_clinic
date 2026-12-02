import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { clinic } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { whatsappLink } from '../lib/submit'
import Button from './ui/Button'

export default function Contact() {
  const ref = useRef(null)
  useReveal(ref)
  const status = useOpenStatus()
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}`

  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="section-y frame bg-white">
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 flex flex-col lg:col-span-5">
          <h2 id="contact-title" className="t-head" data-split>
            Visit Us
          </h2>
          <p className="mt-6 flex items-center gap-2 font-medium" data-reveal>
            <span className={`size-2 rounded-full ${status.open ? 'bg-accent' : 'bg-muted'}`} aria-hidden="true" />
            {status.text}
          </p>
          <address className="mt-8 not-italic" data-reveal>
            {clinic.address.line1}
            <br />
            {clinic.address.line2}, {clinic.address.city}
          </address>
          <p className="mt-4 text-ink/75" data-reveal>
            Mon–Fri 9–7 · Sat 9–2
          </p>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3" data-reveal>
            <a href={clinic.phoneHref} className="link text-ink">{clinic.phone}</a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="link text-ink">WhatsApp</a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="link text-ink">
              Directions <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="mt-10 lg:mt-auto lg:pt-10" data-reveal>
            <Button href="#appointment">Book Appointment</Button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div className="relative h-[55svh] min-h-[380px] overflow-hidden rounded-[10px] bg-stone lg:h-[70svh]" data-clip>
            <iframe
              title={`Map showing ${clinic.name} ${clinic.suffix}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

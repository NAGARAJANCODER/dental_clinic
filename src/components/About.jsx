import { useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import Cutout from './ui/Cutout'

const points = ['Experienced dentists', 'Modern technology', 'Gentle, unhurried care']

export default function About() {
  const ref = useRef(null)
  useReveal(ref)

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="section-y frame bg-paper">
      <div className="grid-12 items-end gap-y-8">
        <h2 id="about-title" className="t-head col-span-12 lg:col-span-7" data-split>
          Creating Healthy Smiles With Care
        </h2>
        <ul className="col-span-12 flex flex-wrap gap-x-8 gap-y-2 lg:col-span-5 lg:flex-col lg:items-end" data-reveal>
          {points.map((p) => (
            <li key={p} className="t-sub font-light">{p}</li>
          ))}
        </ul>
      </div>

      <div className="grid-12 mt-[clamp(3.5rem,7vw,6rem)] items-end gap-y-16">
        <div className="col-span-12 aspect-[16/10] overflow-hidden rounded-[10px] bg-stone lg:col-span-8" data-clip>
          <img
            src="/images/about-wide.webp"
            alt="Bright treatment room with a dental chair"
            loading="lazy"
            width="1800"
            height="1125"
            className="h-[115%] w-full object-cover"
            data-parallax="0.14"
          />
        </div>
        <div className="relative col-span-12 aspect-[3/2] rounded-[10px] bg-sage sm:col-span-8 lg:col-span-4 lg:aspect-auto lg:h-[min(30vw,520px)]">
          <Cutout
            name="chair"
            alt="Modern dental chair with instrument unit"
            className="absolute -top-[18%] left-1/2 block w-[112%] -translate-x-1/2"
            imgClassName="w-full"
            data-cutout="-4"
          />
        </div>
      </div>
    </section>
  )
}

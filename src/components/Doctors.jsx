import { useCallback, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { doctors } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { scrollToTarget } from '../lib/motion'
import Button from './ui/Button'
import Modal from './ui/Modal'
import Cutout from './ui/Cutout'

const fields = ['bg-mist', 'bg-sage', 'bg-stone']

export default function Doctors() {
  const ref = useRef(null)
  useReveal(ref)
  const [profile, setProfile] = useState(null)
  const close = useCallback(() => setProfile(null), [])

  return (
    <section id="doctors" ref={ref} aria-labelledby="doctors-title" className="section-y frame bg-white">
      <div className="grid-12 items-end gap-y-6">
        <h2 id="doctors-title" className="t-head col-span-12" data-split>
          Our Dentists
        </h2>
      </div>

      <ul className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-x-[var(--gap)] gap-y-14 md:grid-cols-3">
        {doctors.map((d, i) => (
          <li key={d.name} className={`group ${i === 1 ? 'md:mt-[8vw]' : ''}`}>
            <button
              onClick={() => setProfile(d)}
              className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[10px] ${fields[i % 3]}`}
              aria-label={`View profile of ${d.name}`}
            >
              <Cutout
                name={d.cutout}
                alt={`Portrait of ${d.name}`}
                className="absolute inset-0 flex items-end justify-center"
                imgClassName="h-[94%] w-auto max-w-none origin-bottom object-contain transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.04]"
                data-cutout="0"
              />
            </button>
            <div className="mt-5" data-reveal>
              <h3 className="t-sub">{d.name}</h3>
              <p className="mt-1 font-medium text-ink">{d.specialisation}</p>
              <button onClick={() => setProfile(d)} className="link mt-4 text-ink">
                View Profile
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Modal open={!!profile} onClose={close} labelledBy="doctor-modal-title">
        {profile && (
          <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
            <div className={`relative aspect-[4/5] overflow-hidden ${fields[doctors.indexOf(profile) % 3]}`}>
              <Cutout
                name={profile.cutout}
                alt={`Portrait of ${profile.name}`}
                className="absolute inset-0 flex items-end justify-center"
                imgClassName="h-[94%] w-auto max-w-none object-contain"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-10">
              <h3 id="doctor-modal-title" className="t-sub">
                {profile.name}
              </h3>
              <p className="mt-3 font-medium">{profile.specialisation}</p>
              <p className="t-small mt-1 text-ink/70">{profile.qualification}</p>
              <p className="mt-6 text-ink/90">{profile.bio}</p>
              <div className="mt-auto pt-8">
                <Button
                  onClick={() => {
                    close()
                    setTimeout(() => scrollToTarget('#appointment'), 350)
                  }}
                >
                  Book with this dentist <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}

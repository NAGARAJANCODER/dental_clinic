import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, Phone } from 'lucide-react'
import { clinic, services, timeSlots } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { useBooking } from '../lib/booking'
import { BOOKING_ENDPOINT, submitToEndpoint, whatsappLink } from '../lib/submit'
import { SocialIcon } from './ui/SocialIcons'
import Button from './ui/Button'

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const empty = { name: '', phone: '', service: '', date: '', time: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter the patient’s name.'
  if (v.phone.replace(/\D/g, '').length < 8) e.phone = 'Please enter a valid phone number.'
  if (!v.service) e.service = 'Please choose a service.'
  if (!v.date) e.date = 'Please choose a preferred date.'
  else if (v.date < todayISO()) e.date = 'Please choose today or a future date.'
  if (!v.time) e.time = 'Please choose a preferred time.'
  return e
}

const formatDate = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }) : ''

const bookingMessage = (v) =>
  `Hello ${clinic.name}, I'd like to request an appointment.\n\n` +
  `Name: ${v.name}\nPhone: ${v.phone}\nService: ${v.service}\nPreferred date: ${formatDate(v.date)}\nPreferred time: ${v.time}` +
  (v.message ? `\nMessage: ${v.message}` : '')

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.9375rem] font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="t-small mt-1.5 text-[#a5443b]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Appointment() {
  const ref = useRef(null)
  useReveal(ref)
  const { service: chosen, setService } = useBooking()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | sent | not-configured | error
  const [submitted, setSubmitted] = useState(null)

  // Pre-select a service picked in the Services section
  useEffect(() => {
    if (chosen) {
      setValues((v) => ({ ...v, service: chosen }))
      setErrors((e) => ({ ...e, service: undefined }))
    }
  }, [chosen])

  const set = (key) => (e) => {
    const val = e.target.value
    setValues((v) => ({ ...v, [key]: val }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    if (key === 'service') setService(val)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`appt-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setStatus('submitting')
    const result = await submitToEndpoint(BOOKING_ENDPOINT, {
      type: 'appointment-request',
      ...values,
      submittedAt: new Date().toISOString(),
    })
    setSubmitted(values)
    setStatus(result.status)
    if (result.status === 'sent') {
      setValues(empty)
      setService('')
    }
  }

  const ariaFor = (k) => ({
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `appt-${k}-error` : undefined,
  })

  return (
    <section id="appointment" ref={ref} aria-labelledby="appointment-title" className="section-y frame bg-stone">
      <div className="grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-5">
          <h2 id="appointment-title" className="t-head" data-split>
            Book Your Visit
          </h2>
          <p className="t-lead mt-6 text-ink" data-reveal>
            Pick a treatment and a time. We’ll call to confirm.
          </p>

          <div className="mt-12 space-y-8" data-reveal>
            <div>
              <p className="t-small text-ink/75">Prefer to call?</p>
              <a href={clinic.phoneHref} className="t-sub mt-1 inline-block transition-colors hover:text-accent">
                {clinic.phone}
              </a>
            </div>
            <a
              href={whatsappLink(`Hello ${clinic.name}, I'd like to book an appointment.`)}
              target="_blank"
              rel="noreferrer"
              className="link text-ink"
            >
              <SocialIcon name="WhatsApp" className="size-5" /> Message our front desk on WhatsApp
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7" data-reveal>
          <div className="rounded-[14px] bg-white p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'sent' || status === 'not-configured' || status === 'error' ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  role="status"
                  aria-live="polite"
                  className="py-4"
                >
                  {status === 'sent' ? (
                    <>
                      <CircleCheck className="size-12 text-accent" strokeWidth={1.6} />
                      <h3 className="t-sub mt-6">Request received</h3>
                      <p className="mt-4 text-lg leading-relaxed text-ink/80">
                        Thank you, {submitted?.name}. We’ve received your request for <strong>{submitted?.service}</strong>{' '}
                        on {formatDate(submitted?.date)} at {submitted?.time}.
                      </p>
                      <p className="mt-3 leading-relaxed text-ink/70">
                        This is a request, not a confirmed booking. Our team will call you on {submitted?.phone} to
                        confirm your appointment time.
                      </p>
                    </>
                  ) : (
                    <>
                      <CircleAlert className="size-12 text-accent" strokeWidth={1.6} />
                      <h3 className="t-sub mt-6">
                        {status === 'error' ? 'We couldn’t send your request' : 'Send your request directly'}
                      </h3>
                      <p className="mt-4 text-lg leading-relaxed text-ink/80">
                        {status === 'error'
                          ? 'Something went wrong while sending. Your details are still here, so send them on WhatsApp or give us a call instead.'
                          : 'Online booking isn’t connected yet, so nothing has been booked. Send these details to our front desk on WhatsApp, or call us, and we’ll confirm your appointment.'}
                      </p>
                      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button href={whatsappLink(bookingMessage(submitted || values))} target="_blank" rel="noreferrer">
                          <SocialIcon name="WhatsApp" className="size-5" /> Send on WhatsApp
                        </Button>
                        <Button href={clinic.phoneHref} variant="ink">
                          <Phone className="size-4" /> Call {clinic.phone}
                        </Button>
                      </div>
                    </>
                  )}
                  <button
                    onClick={() => setStatus('idle')}
                    className="link mt-8 text-ink"
                  >
                    {status === 'sent' ? 'Make another request' : 'Back to the form'}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <h3 className="t-sub sm:col-span-2">
                    Appointment request
                  </h3>

                  <Field label="Patient Name" id="appt-name" error={errors.name}>
                    <input
                      id="appt-name"
                      className="field"
                      autoComplete="name"
                      placeholder="Full name"
                      value={values.name}
                      onChange={set('name')}
                      {...ariaFor('name')}
                    />
                  </Field>
                  <Field label="Phone Number" id="appt-phone" error={errors.phone}>
                    <input
                      id="appt-phone"
                      className="field"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={values.phone}
                      onChange={set('phone')}
                      {...ariaFor('phone')}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Select Service" id="appt-service" error={errors.service}>
                      <select id="appt-service" className="field" value={values.service} onChange={set('service')} {...ariaFor('service')}>
                        <option value="">Choose a treatment</option>
                        {services.map((s) => (
                          <option key={s.id}>{s.title}</option>
                        ))}
                        <option>Not sure, I’d like a consultation</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Preferred Date" id="appt-date" error={errors.date}>
                    <input
                      id="appt-date"
                      className="field"
                      type="date"
                      min={todayISO()}
                      value={values.date}
                      onChange={set('date')}
                      {...ariaFor('date')}
                    />
                  </Field>
                  <Field label="Preferred Time" id="appt-time" error={errors.time}>
                    <select id="appt-time" className="field" value={values.time} onChange={set('time')} {...ariaFor('time')}>
                      <option value="">Choose a time</option>
                      {timeSlots.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </Field>

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="t-small text-ink/75">We’ll call to confirm.</p>
                    <Button type="submit" disabled={status === 'submitting'} className="sm:shrink-0">
                      {status === 'submitting' ? (
                        <>
                          <LoaderCircle className="size-4 animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Book Your Appointment
                          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

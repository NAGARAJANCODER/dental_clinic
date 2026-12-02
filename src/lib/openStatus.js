import { clinic } from '../data/site'

const fmt = (h) => {
  const hr = Math.floor(h)
  const min = Math.round((h - hr) * 60)
  const ap = hr >= 12 ? 'pm' : 'am'
  const h12 = hr % 12 || 12
  return min ? `${h12}:${String(min).padStart(2, '0')} ${ap}` : `${h12} ${ap}`
}
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Live open/closed status in the clinic's own time zone. */
export function getOpenStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: clinic.timeZone, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t) => parts.find((p) => p.type === t)?.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const hour = Number(get('hour')) + Number(get('minute')) / 60
  const today = clinic.schedule[day]
  if (today && hour >= today[0] && hour < today[1]) {
    return { open: true, text: `Open now, until ${fmt(today[1])}` }
  }
  if (today && hour < today[0]) return { open: false, text: `Closed, opens today at ${fmt(today[0])}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const s = clinic.schedule[d]
    if (s) return { open: false, text: `Closed, opens ${i === 1 ? 'tomorrow' : DAYS[d]} at ${fmt(s[0])}` }
  }
  return { open: false, text: 'Closed' }
}

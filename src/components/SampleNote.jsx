import { sampleContent } from '../data/site'

/** Visible reminder that placeholder content must be replaced. Turn off via `sampleContent` in data/site.js. */
export default function SampleNote({ children, className = '' }) {
  if (!sampleContent) return null
  return <p className={`t-small text-ink/70 ${className}`}>{children}</p>
}

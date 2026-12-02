import { clinic } from '../../data/site'

export default function Logo({ className = '' }) {
  return (
    <span className={`flex items-baseline gap-2 leading-none ${className}`}>
      <span className="font-display text-[1.7rem] font-normal tracking-[-0.03em]">{clinic.name}</span>
      <span className="hidden text-[0.8125rem] font-medium text-ink/70 sm:inline">{clinic.suffix}</span>
    </span>
  )
}

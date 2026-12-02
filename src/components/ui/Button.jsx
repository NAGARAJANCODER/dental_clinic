import { scrollToTarget } from '../../lib/motion'

/** Pill button. Hash links scroll smoothly; everything else behaves like a normal link or button. */
export default function Button({ href, variant = 'primary', className = '', children, onClick, ...rest }) {
  const cls = `btn btn-${variant} group ${className}`
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        onClick={(e) => {
          if (href.startsWith('#')) {
            e.preventDefault()
            scrollToTarget(href)
          }
          onClick?.(e)
        }}
        {...rest}
      >
        {children}
      </a>
    )
  }
  return (
    <button className={cls} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

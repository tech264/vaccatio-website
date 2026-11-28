import { Link } from 'react-router-dom'

/* variant="dark" → for light backgrounds (header); variant="light" → for dark backgrounds (footer) */
export default function Logo({ variant = 'dark', className = '' }) {
  const src = variant === 'light' ? '/assets/logo/logo-light.png' : '/assets/logo/logo-dark.png'
  return (
    <Link to="/" aria-label="Vaccatio home" translate="no" className={`inline-flex no-underline ${className}`}>
      <img src={src} alt="Vaccatio" width={495} height={208} className="h-12 w-auto max-sm:h-10" />
    </Link>
  )
}

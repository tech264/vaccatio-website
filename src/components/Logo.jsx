import { Link } from 'react-router-dom'

export default function Logo({ className = 'text-navy' }) {
  return (
    <Link
      to="/"
      aria-label="Vaccatio home"
      translate="no"
      className={`font-serif text-[28px] font-semibold tracking-[-.02em] no-underline max-sm:text-2xl ${className}`}
    >
      Vacca<span className="text-orange">tio</span>
    </Link>
  )
}

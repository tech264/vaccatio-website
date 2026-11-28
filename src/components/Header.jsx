import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo'
import { WhatsAppIcon } from './Icons'
import { waLink } from '../lib/whatsapp'

const links = [
  { label: 'Purpose trips', to: '/#purpose' },
  { label: 'Holidays', to: '/#journeys' },
  { label: 'Visa', to: '/#visa' },
  { label: 'Our directors', to: '/directors', page: true },
  { label: 'Contact', to: '/#enquire' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const linkCls =
    'text-muted no-underline hover:text-navy max-lg:block max-lg:border-b max-lg:border-line max-lg:py-4 max-lg:text-xl max-lg:text-navy'
  const bar = 'block h-0.5 w-[18px] rounded-sm bg-navy transition-[transform,opacity] duration-200'

  return (
    /* No backdrop blur on small screens: it would trap the fixed mobile menu inside the header */
    <header className="sticky top-0 z-50 border-b border-line bg-white lg:bg-white/92 lg:backdrop-blur-[10px] lg:backdrop-saturate-[1.4]">
      <div className="wrap flex h-[72px] items-center justify-between gap-5">
        <Logo />
        <ul
          id="navMenu"
          className={`m-0 flex list-none gap-7 p-0 text-[15px] font-medium max-lg:fixed max-lg:inset-x-0 max-lg:top-[72px] max-lg:bottom-0 max-lg:flex-col max-lg:gap-0 max-lg:overscroll-contain max-lg:bg-white max-lg:px-6 max-lg:py-4 max-lg:transition-[opacity,transform,visibility] max-lg:duration-200 ${
            open ? '' : 'max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0'
          }`}
        >
          {links.map((l) => (
            <li key={l.label}>
              {l.page ? (
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `${linkCls} ${isActive ? '!text-navy font-bold' : ''}`}
                >
                  {l.label}
                </NavLink>
              ) : (
                <Link to={l.to} onClick={() => setOpen(false)} className={linkCls}>
                  {l.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2.5">
          <a className="btn btn-wa" href={waLink("Hi Vaccatio, I'd like to plan a trip.")} target="_blank" rel="noopener">
            <WhatsAppIcon />
            <span className="max-sm:hidden">WhatsApp us</span>
          </a>
          <button
            ref={btnRef}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="navMenu"
            onClick={() => setOpen((o) => !o)}
            className="hidden size-11 flex-col items-center justify-center gap-1 rounded-full border border-line bg-white max-lg:flex"
          >
            <span className={`${bar} ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
            <span className={`${bar} ${open ? 'opacity-0' : ''}`} />
            <span className={`${bar} ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  )
}

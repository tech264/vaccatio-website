import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { WhatsAppIcon } from './Icons'
import { waLink } from '../lib/whatsapp'

const links = [
  { label: 'Purpose trips', to: '/#purpose', id: 'purpose' },
  { label: 'Holidays', to: '/#journeys', id: 'journeys' },
  { label: 'Visa', to: '/#visa', id: 'visa' },
  { label: 'Our directors', to: '/#directors', id: 'directors' },
  { label: 'Contact', to: '/#enquire', id: 'enquire' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const { pathname } = useLocation()
  const [active, setActive] = useState(null)

  /* Highlight the nav link whose section is crossing the middle of the screen */
  useEffect(() => {
    if (pathname !== '/') { setActive(null); return }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
        else setActive((a) => (a === e.target.id ? null : a))
      }),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [pathname])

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
    'text-white/85 no-underline hover:text-gold-light max-lg:block max-lg:border-b max-lg:border-white/10 max-lg:py-4 max-lg:text-xl max-lg:text-white'
  const bar = 'block h-0.5 w-[18px] rounded-sm bg-gold-light transition-[transform,opacity] duration-200'

  return (
    /* No backdrop blur on small screens: it would trap the fixed mobile menu inside the header */
    <header className="bg-brand-gradient sticky top-0 z-50 border-b border-gold/40">
      <div className="wrap flex h-[72px] items-center justify-between gap-5">
        <Logo variant="light" />
        <ul
          id="navMenu"
          className={`m-0 flex list-none gap-7 p-0 text-[15px] font-medium max-lg:fixed max-lg:inset-x-0 max-lg:top-[72px] max-lg:bottom-0 max-lg:flex-col max-lg:gap-0 max-lg:overscroll-contain max-lg:bg-primary-dark max-lg:px-6 max-lg:py-4 max-lg:transition-[opacity,transform,visibility] max-lg:duration-200 ${
            open ? '' : 'max-lg:invisible max-lg:-translate-y-2 max-lg:opacity-0'
          }`}
        >
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                onClick={() => setOpen(false)}
                aria-current={active === l.id ? 'location' : undefined}
                className={`${linkCls} ${active === l.id ? '!text-gold-light font-bold underline decoration-gold decoration-2 underline-offset-[10px]' : ''}`}
              >
                {l.label}
              </Link>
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
            className="hidden size-11 flex-col items-center justify-center gap-1 rounded-full border border-gold/60 bg-transparent max-lg:flex"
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

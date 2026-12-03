import { Link } from 'react-router-dom'
import Logo from './Logo'
import { social } from '../data/site'

const cols = [
  {
    title: 'Trips',
    links: [
      ['Business discovery', '/#purpose'],
      ['Study visits', '/#purpose'],
      ['Food trails', '/#purpose'],
      ['Holidays', '/#journeys'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Our directors', '/#directors'],
      ['Visa help', '/#visa'],
      ['Contact', '/#enquire'],
    ],
  },
]

export default function Footer() {
  const a = 'no-underline hover:text-gold-light'
  return (
    <footer className="border-t-[3px] border-gold bg-primary-dark pt-16 pb-8 text-[15px] text-white/70">
      <div className="wrap">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 max-lg:grid-cols-2">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-[300px]">Travel with a purpose. Holidays, business, study and food trips, anywhere in the world.</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="mb-3 font-sans text-[15px] font-bold text-white">{c.title}</h3>
              <ul className="m-0 list-none p-0 leading-loose">
                {c.links.map(([label, to]) => (
                  <li key={label}><Link className={a} to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="mb-3 font-sans text-[15px] font-bold text-white">Follow</h3>
            <ul className="m-0 list-none p-0 leading-loose">
              <li><a className={a} href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a className={a} href={social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a className={a} href={social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[13px]">
          <span>© {new Date().getFullYear()} Vacatio</span>
        </div>
      </div>
    </footer>
  )
}

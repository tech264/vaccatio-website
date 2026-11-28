import { Link } from 'react-router-dom'
import PhotoSlot from '../components/PhotoSlot'
import { directorById, shaCardTiles } from '../data/site'

/* Each director's card has its own look: a route map, passport stamps, Reels, a quote. */

function Who({ d, slotStyle, className = '' }) {
  return (
    <div className={`flex items-end gap-[18px] ${className}`}>
      <PhotoSlot name={d.name} photo={d.photo} style={slotStyle} />
      <div>
        <h3 className="text-[26px]">{d.name}</h3>
        <p className="mt-0.5 text-sm opacity-75">{d.cardRole}</p>
      </div>
    </div>
  )
}

function Stat({ d, valueClass = '' }) {
  return (
    <div>
      <b className={`block font-serif text-[64px] leading-none font-semibold tabular-nums max-sm:text-[52px] ${valueClass}`}>{d.cardStat.value}</b>
      <span className="text-[15px] opacity-80">{d.cardStat.label}</span>
    </div>
  )
}

function ProfileLink({ d }) {
  return (
    <Link
      to={`/directors#${d.id}`}
      className="self-start border-b-2 border-current pb-0.5 text-sm font-bold no-underline opacity-85 transition-opacity hover:opacity-100"
    >
      Full profile<span className="sr-only"> of {d.name}</span> <span aria-hidden="true">→</span>
    </Link>
  )
}

const card = 'relative flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] p-8 max-sm:p-6'
const leads = 'm-0 text-[13px] font-bold tracking-[.06em] uppercase'

export default function DirectorsPreview() {
  const dr = directorById['dr-huzair']
  const hz = directorById.hazeeb
  const fs = directorById['foodie-sha']
  const cs = directorById['cp-suhail']

  return (
    <section id="directors" className="section bg-navy text-white">
      <div className="wrap">
        <p className="eyebrow">The people behind your trip</p>
        <h2>Four directors.<br />Four ways of seeing the world.</h2>
        <p className="lead !text-white/70 max-sm:hidden">Each of them leads the kind of trip they know best, and travels with you on the big ones.</p>

        <div className="rail mt-12 grid auto-rows-[minmax(300px,auto)] grid-cols-[1.25fr_1fr] gap-5 [--rail-w:86%] max-lg:grid-cols-1 max-sm:mt-6">
          {/* Dr. Huzair: route map */}
          <article className={`${card} dots-14 bg-navy-2`}>
            <svg className="absolute top-6 right-6 h-[40%] w-[44%] max-sm:hidden" viewBox="0 0 300 200" fill="none" aria-hidden="true">
              <path d="M20 170 C 80 60, 160 60, 200 110 S 270 170, 285 30" stroke="#E0703A" strokeWidth="2" strokeDasharray="6 6" />
              <g fill="#E0703A"><circle cx="20" cy="170" r="6" /><circle cx="200" cy="110" r="6" /><circle cx="285" cy="30" r="6" /></g>
              <g fill="#E0703A" fillOpacity=".25"><circle cx="20" cy="170" r="13" /><circle cx="200" cy="110" r="13" /><circle cx="285" cy="30" r="13" /></g>
            </svg>
            <Who d={dr} />
            <Stat d={dr} />
            <p className={`${leads} text-peach`}>{dr.cardLeads}</p>
            <ProfileLink d={dr} />
          </article>

          {/* Hazeeb: passport stamps */}
          <article className={`${card} bg-sand text-navy`}>
            <span className="stamp top-[18px] right-6 size-[104px] -rotate-[14deg] text-orange max-sm:-top-1.5 max-sm:-right-1.5 max-sm:size-[70px] max-sm:text-[8px]">VISA<br />APPROVED</span>
            <span className="stamp top-6 right-[140px] h-[62px] w-[104px] rotate-[9deg] !rounded-lg text-navy max-sm:hidden">ENTRY<br />SCHENGEN</span>
            <span className="stamp top-[136px] right-9 size-[72px] rotate-[20deg] text-wa max-sm:hidden">UAE</span>
            <Who d={hz} className="max-sm:pr-14" />
            <Stat d={hz} />
            <p className={`${leads} text-orange-d`}>{hz.cardLeads}</p>
            <ProfileLink d={hz} />
          </article>

          {/* Foodie Sha: Reels */}
          <article className={`${card} bg-white text-ink`}>
            <Who d={fs} slotStyle={{ color: 'var(--color-orange)' }} />
            <div className="flex gap-2.5">
              {shaCardTiles.map((t) => (
                <div key={t.src} className="reel-play relative aspect-[9/16] flex-1 overflow-hidden rounded-[10px]">
                  <img src={t.src} width={t.w} height={t.h} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Stat d={fs} valueClass="text-orange" />
              <p className={`${leads} text-orange-d`}>{fs.cardLeads}</p>
            </div>
            <ProfileLink d={fs} />
          </article>

          {/* CP Suhail: quote */}
          <article className={`${card} bg-orange`}>
            <Who d={cs} />
            <blockquote className="m-0 font-serif text-[30px] leading-[1.25] italic max-sm:text-2xl">{cs.quote}</blockquote>
            <Stat d={cs} />
            <ProfileLink d={cs} />
          </article>
        </div>

        <div className="mt-11 flex justify-center max-sm:mt-8">
          <Link className="btn btn-primary" to="/directors">See more about our directors <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  )
}

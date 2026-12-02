import PhotoSlot from '../components/PhotoSlot'
import { InstagramIcon, YouTubeIcon } from '../components/Icons'
import { directors, shaCardTiles } from '../data/directors'

/* Each director's card has its own look: a route map, passport stamps, Reels, a quote.
   All words and numbers come from src/data/directors.js. */

const byId = Object.fromEntries(directors.map((d) => [d.id, d]))

const social = 'inline-flex items-center gap-1.5 text-sm font-bold text-gold-dark no-underline hover:underline'

/* badge = classes for the "Director" pill, so it stands out on every card colour */
function Who({ d, slotStyle, badge, className = '' }) {
  return (
    <div className={`flex items-end gap-[18px] ${className}`}>
      <PhotoSlot name={d.name} photo={d.photo} style={slotStyle} />
      <div>
        <span className={`mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-[.14em] uppercase ${badge}`}>
          <span aria-hidden="true">★</span> Director
        </span>
        <h3 className="text-[26px]">{d.name}</h3>
        <p className="mt-0.5 text-sm opacity-75">{d.role}</p>
        {(d.instagram || d.youtube) && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {d.instagram && (
              <a href={d.instagram.href} target="_blank" rel="noopener" aria-label={`${d.name} on Instagram`} className={social}>
                <InstagramIcon /> {d.instagram.handle}
              </a>
            )}
            {d.youtube && (
              <a href={d.youtube.href} target="_blank" rel="noopener" aria-label={`${d.name} on YouTube`} className={social}>
                <YouTubeIcon /> {d.youtube.handle}
              </a>
            )}
          </div>
        )}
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

/* chip = outlined pills, trip = filled pills, both coloured to suit the card */
function Pills({ list, cls }) {
  return (
    <div>
      <p className={`mb-2 text-xs font-bold tracking-[.1em] uppercase ${list.highlight ? '' : 'opacity-70'}`}>
        {list.highlight && <span aria-hidden="true">⚠ </span>}{list.label}
      </p>
      <div className="flex flex-wrap gap-2">
        {list.items.map((t, i) => (
          <span key={i} className={`rounded-full border px-3 py-[6px] text-[13px] font-semibold ${cls}`}>{t}</span>
        ))}
      </div>
    </div>
  )
}

/* Bio, stats, chips and trips: the details that used to be on the separate profile page */
function Details({ d, look }) {
  return (
    <div className={`flex flex-col gap-5 border-t pt-6 ${look.rule}`}>
      <p className="m-0 text-[15px] leading-[1.65] opacity-90">{d.bio}</p>
      <div className="flex flex-wrap gap-x-9 gap-y-3">
        {d.stats.map((s) => (
          <div key={s.label}>
            <b className={`block font-serif text-[40px] leading-none font-semibold tabular-nums max-sm:text-[34px] ${look.stat}`}>{s.value}</b>
            <span className="text-[13px] opacity-80">{s.label}</span>
          </div>
        ))}
      </div>
      {d.lists.map((l) => (
        <Pills key={l.label} list={l} cls={l.highlight ? look.risk : l.filled ? look.trip : look.chip} />
      ))}
    </div>
  )
}

const card = 'relative flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] p-8 max-sm:justify-start max-sm:gap-5 max-sm:p-6'
const leads = 'm-0 text-[13px] font-bold tracking-[.06em] uppercase'

/* Colours for the new details, per card */
const look = {
  dark: { rule: 'border-white/20', stat: '', chip: 'border-gold text-white', trip: 'border-transparent bg-gold-gradient text-primary-dark' },
  green: { rule: 'border-primary/15', stat: '', chip: 'border-primary/40 text-primary', trip: 'border-primary bg-primary text-white', risk: 'border-[#B3261E] bg-[#B3261E] text-white' },
  gold: { rule: 'border-primary-dark/25', stat: '', chip: 'border-primary-dark/50 text-primary-dark', trip: 'border-primary-dark bg-primary-dark text-gold-light' },
}

export default function DirectorsPreview() {
  const dr = byId['dr-huzair']
  const hz = byId.haseeb
  const fs = byId['jaheer-sha']
  const cs = byId['cp-suhail']

  return (
    <section id="directors" className="section bg-primary text-white">
      <div className="wrap">
        <p className="eyebrow">The people behind your trip</p>
        <h2><span className="text-gold-light">Four directors.</span><br />Four ways of seeing the world.</h2>
        <p className="lead !text-white/70 max-sm:hidden">Vacatio is run by four directors, not a call centre. Each of them leads the kind of trip they know best, and travels with you on the big ones.</p>

        <div className="rail mt-12 grid auto-rows-[minmax(300px,auto)] grid-cols-[1.25fr_1fr] gap-5 [--rail-w:86%] max-lg:grid-cols-1 max-sm:mt-6">
          {/* Dr. Huzair: route map */}
          <article id={dr.id} className={`${card} dots-14 bg-primary-light`}>
            <svg className="absolute top-6 right-6 h-[40%] w-[44%] max-sm:hidden" viewBox="0 0 300 200" fill="none" aria-hidden="true">
              <path d="M20 170 C 80 60, 160 60, 200 110 S 270 170, 285 30" stroke="#C9A46A" strokeWidth="2" strokeDasharray="6 6" />
              <g fill="#C9A46A"><circle cx="20" cy="170" r="6" /><circle cx="200" cy="110" r="6" /><circle cx="285" cy="30" r="6" /></g>
              <g fill="#C9A46A" fillOpacity=".25"><circle cx="20" cy="170" r="13" /><circle cx="200" cy="110" r="13" /><circle cx="285" cy="30" r="13" /></g>
            </svg>
            <Who d={dr} badge="bg-gold-gradient text-primary-dark" />
            <Stat d={dr} />
            <p className={`${leads} text-gold-light`}>{dr.cardLeads}</p>
            <Details d={dr} look={look.dark} />
          </article>

          {/* Haseeb: passport stamps */}
          <article id={hz.id} className={`${card} bg-cream text-primary`}>
            <span className="stamp top-[18px] right-6 size-[104px] -rotate-[14deg] text-gold-dark max-sm:-top-1.5 max-sm:-right-1.5 max-sm:size-[70px] max-sm:text-[8px]">VISA<br />APPROVED</span>
            <span className="stamp top-6 right-[140px] h-[62px] w-[104px] rotate-[9deg] !rounded-lg text-primary max-sm:hidden">ENTRY<br />SCHENGEN</span>
            <span className="stamp top-[136px] right-9 size-[72px] rotate-[20deg] text-primary-light max-sm:hidden">UAE</span>
            <Who d={hz} badge="bg-primary text-gold-light" className="max-sm:pr-14" />
            <Stat d={hz} />
            <p className={`${leads} text-primary-light`}>{hz.cardLeads}</p>
            <Details d={hz} look={look.green} />
          </article>

          {/* Jaheer Sha: Reels */}
          <article id={fs.id} className={`${card} border-t-[3px] border-gold bg-white text-ink`}>
            <Who d={fs} badge="bg-primary text-gold-light" slotStyle={{ color: 'var(--color-gold-dark)' }} />
            <a href={fs.instagram.href} target="_blank" rel="noopener" aria-label={`Watch ${fs.name}'s Reels on Instagram`} className="flex gap-2.5">
              {shaCardTiles.map((t) => (
                <div key={t.src} className="reel-play relative aspect-[9/16] flex-1 overflow-hidden rounded-[10px]">
                  <img src={t.src} width={t.w} height={t.h} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                </div>
              ))}
            </a>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <Stat d={fs} valueClass="text-gold-dark" />
              <p className={`${leads} text-primary-light`}>{fs.cardLeads}</p>
            </div>
            <Details d={fs} look={look.green} />
          </article>

          {/* CP Suhail: quote */}
          <article id={cs.id} className={`${card} bg-gold-gradient text-primary-dark`}>
            <Who d={cs} badge="bg-primary-dark text-gold-light" />
            <blockquote className="m-0 font-serif text-[30px] leading-[1.25] italic max-sm:text-2xl">{cs.quote}</blockquote>
            <Stat d={cs} />
            <p className={`${leads} text-primary-dark/80`}>{cs.cardLeads}</p>
            <Details d={cs} look={look.gold} />
          </article>
        </div>
      </div>
    </section>
  )
}

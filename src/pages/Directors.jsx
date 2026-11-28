import { Link } from 'react-router-dom'
import PhotoSlot from '../components/PhotoSlot'
import usePageTitle from '../components/usePageTitle'
import { directors } from '../data/site'
import { waLink } from '../lib/whatsapp'

/* Each profile has its own colours. flip = photo on the right on desktop. */
const looks = {
  'dr-huzair': { section: 'bg-sand', photo: 'text-navy bg-white', flip: false },
  hazeeb: { section: 'bg-white', photo: 'text-navy bg-sand', flip: true },
  'foodie-sha': { section: 'bg-sand', photo: 'text-orange bg-white', stat: 'text-orange', flip: false },
  'cp-suhail': { section: 'bg-orange text-white', photo: 'text-white bg-white/8', flip: true, onOrange: true },
}

function Chips({ items, highlight, onOrange }) {
  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {items.map((t, i) => (
        <span
          key={i}
          className={`rounded-full border px-3.5 py-[7px] text-sm font-semibold ${
            highlight ? 'border-orange bg-orange text-white' : onOrange ? 'border-white/50' : 'border-[rgba(127,127,127,.3)]'
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  )
}

function Profile({ d }) {
  const look = looks[d.id]
  const photo = <PhotoSlot size="profile" name={d.name} photo={d.photo} className={`w-full max-lg:max-w-[420px] ${look.photo}`} />

  return (
    <section id={d.id} className={`py-[104px] max-sm:py-[72px] ${look.section}`}>
      <div
        className={`wrap grid items-center gap-16 max-lg:grid-cols-1 max-lg:gap-10 ${
          look.flip ? 'grid-cols-[minmax(0,7fr)_minmax(0,5fr)]' : 'grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'
        }`}
      >
        {d.id === 'hazeeb' ? (
          <div className="relative max-lg:max-w-[420px]">
            {photo}
            <span className="stamp -top-[18px] -right-[18px] z-[2] size-[110px] -rotate-[14deg] bg-white/70 text-orange max-sm:-right-1.5 max-sm:scale-80">VISA<br />APPROVED</span>
            <span className="stamp bottom-10 -left-[22px] z-[2] h-[66px] w-[116px] rotate-[9deg] !rounded-lg bg-white/70 text-navy max-sm:-left-2 max-sm:scale-80">ENTRY<br />SCHENGEN</span>
          </div>
        ) : (
          photo
        )}

        <div className={look.flip ? 'lg:-order-1' : ''}>
          <p className={`eyebrow ${look.onOrange ? '!text-white' : ''}`}>{d.eyebrow}</p>
          <h2 className="mb-4 text-[clamp(40px,4.6vw,60px)]">{d.name}</h2>
          {d.quote && (
            <blockquote className="mb-6 font-serif text-[clamp(26px,3vw,36px)] leading-[1.25] italic">{d.quote}</blockquote>
          )}
          <p className="mb-7 max-w-[600px] text-lg leading-[1.7]">{d.lead}</p>

          <div className="mb-7 flex flex-wrap gap-11 border-y border-[rgba(127,127,127,.25)] py-[22px] max-sm:gap-7">
            {d.stats.map((s) => (
              <div key={s.label}>
                <b className={`block font-serif text-5xl leading-none font-semibold tabular-nums max-sm:text-[40px] ${look.stat || ''}`}>{s.value}</b>
                <span className="text-sm opacity-75">{s.label}</span>
              </div>
            ))}
          </div>

          {d.reels && (
            <>
              <p className="mb-2.5 text-xs font-bold tracking-[.1em] uppercase opacity-65">From the feed</p>
              <div className="mb-6 grid grid-cols-4 gap-2.5 max-sm:grid-cols-2">
                {d.reels.map((r, i) => (
                  <a key={i} href={r.href} aria-label={`Watch a ${d.name} Reel`} className="reel-play group relative block aspect-[9/16] overflow-hidden rounded-xl">
                    <img src={r.img} alt="" width="500" height="375" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04]" />
                  </a>
                ))}
              </div>
            </>
          )}

          {d.lists.map((l) => (
            <div key={l.label}>
              <p className="mb-2.5 text-xs font-bold tracking-[.1em] uppercase opacity-65">{l.label}</p>
              <Chips items={l.items} highlight={l.highlight} onOrange={look.onOrange} />
            </div>
          ))}

          <div className="mt-2 flex flex-wrap gap-3">
            <a
              className={`btn ${look.onOrange ? 'btn-light' : 'btn-primary'}`}
              href={waLink(`Hi Vaccatio, I’d like to travel on a trip led by ${d.name}.`)}
              target="_blank"
              rel="noopener"
            >
              {d.cta}
            </a>
            {d.second.href.startsWith('/') ? (
              <Link className={`btn btn-ghost ${look.onOrange ? 'text-white' : 'text-navy'}`} to={d.second.href}>{d.second.text}</Link>
            ) : (
              <a className={`btn btn-ghost ${look.onOrange ? 'text-white' : 'text-navy'}`} href={d.second.href}>{d.second.text}</a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Directors() {
  usePageTitle(
    'Our directors · Vaccatio',
    'Meet the four directors of Vaccatio: Dr. Huzair, Hazeeb, Foodie Sha and CP Suhail, and the trips each of them leads.',
  )

  return (
    <>
      <section className="dots-16 bg-navy pt-24 pb-[72px] text-white max-sm:pt-[72px] max-sm:pb-14">
        <div className="wrap">
          <p className="eyebrow !text-peach">Our directors</p>
          <h1 className="max-w-[820px] text-[clamp(40px,5.4vw,72px)]">Four people. Four reasons to travel.</h1>
          <p className="lead !text-white/75">
            A doctor who travels, a visa expert, a food storyteller and a trainer. Each one leads the trips they know best, and each one travels with you on the big ones.
          </p>
          <nav className="mt-8 flex flex-wrap gap-2.5" aria-label="Jump to a director">
            {directors.map((d) => (
              <a key={d.id} href={`#${d.id}`} className="rounded-full border-[1.5px] border-white/35 px-[18px] py-2.5 text-[15px] font-semibold no-underline transition-colors hover:border-white hover:bg-white/10">
                {d.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {directors.map((d) => <Profile key={d.id} d={d} />)}

      <section className="section bg-navy text-center text-white">
        <div className="wrap">
          <h2>Not sure who to travel with?</h2>
          <p className="lead !mx-auto !mt-4 !mb-7 !text-white/75">
            Tell us your reason for travelling. We’ll match you with the right director and the right trip.
          </p>
          <Link className="btn btn-primary" to="/#enquire">Plan my trip</Link>
        </div>
      </section>
    </>
  )
}

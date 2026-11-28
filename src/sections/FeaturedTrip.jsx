import { useState } from 'react'
import { countries, exampleTrip, photoSrcSet } from '../data/site'

export default function FeaturedTrip({ onCountry, onPlan }) {
  const [picked, setPicked] = useState(countries[0])
  const any = picked.value === 'Any country'
  const title = any ? 'Any country' : picked.value.replace(/^the /, 'The ')
  const inSentence = any ? 'your chosen country' : picked.value

  const pick = (c) => {
    setPicked(c)
    onCountry(c.value === 'Any country' ? '' : c.label)
  }

  return (
    <section id="featured" className="section bg-cream">
      <div className="wrap grid grid-cols-[1fr_1.05fr] items-center gap-14 max-lg:grid-cols-1">
        <div className="relative aspect-[4/5] overflow-hidden rounded-card max-sm:hidden">
          <img
            src="/assets/img/photo-f173217051-960.webp"
            srcSet={photoSrcSet('f173217051')}
            sizes="(max-width:1000px) 100vw, 45vw"
            width="960"
            height="1200"
            alt="Airport departures board"
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-4">
            <div>
              <small className="block text-xs font-semibold tracking-[.06em] text-muted uppercase">Destination</small>
              <b className="font-serif text-[22px] text-primary">{title}</b>
            </div>
            <div className="text-right">
              <small className="block text-xs font-semibold tracking-[.06em] text-muted uppercase">Duration</small>
              <b className="font-serif text-[22px] text-primary">{exampleTrip.duration}</b>
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">How a purpose trip works</p>
          <h2>{title}, with a purpose</h2>
          <p className="lead max-sm:hidden">
            Pick the country. We plan the same kind of trip there: a few days to see the place, then the days that serve your reason for going.
          </p>

          <div className="rail mt-6 flex flex-wrap gap-2 [--rail-w:auto]" role="group" aria-label="Choose a country">
            {countries.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-pressed={picked.value === c.value}
                onClick={() => pick(c)}
                className="rounded-full border-[1.5px] border-cream-2 bg-white px-4 py-[9px] font-sans text-sm leading-normal font-semibold text-primary transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
              >
                {c.label}
              </button>
            ))}
          </div>

          <p className="mt-6 text-[13px] font-bold tracking-[.06em] text-muted uppercase">{exampleTrip.title}</p>
          <ul className="mt-3.5 mb-7 list-none border-l-2 border-dashed border-cream-2 p-0">
            {exampleTrip.days.map((d) => (
              <li
                key={d.day}
                className="relative pb-[18px] pl-[26px] before:absolute before:top-1.5 before:-left-[7px] before:size-3 before:rounded-full before:bg-gold before:shadow-[0_0_0_4px_var(--color-cream)]"
              >
                <b className="block text-[13px] tracking-[.08em] text-primary-light uppercase">{d.day}</b>
                <span className="font-semibold">{d.text.replace('{country}', inSentence)}</span>
              </li>
            ))}
          </ul>

          <div className="mb-7 flex flex-wrap gap-2">
            {exampleTrip.includes.map((i) => (
              <span key={i} className="rounded-full border border-line bg-white px-3.5 py-[7px] text-sm font-semibold text-primary">✓ {i}</span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a className="btn btn-primary" href="#enquire" onClick={onPlan}>
              {any ? 'Plan this trip' : `Plan my ${picked.label} trip`}
            </a>
            <span className="font-semibold text-muted">Price depends on country and dates</span>
          </div>
        </div>
      </div>
    </section>
  )
}

import { journeys, photoSrcSet } from '../data/site'

export default function Journeys() {
  return (
    <section id="journeys" className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Just want a holiday?</p>
            <h2>Popular journeys</h2>
          </div>
          <a className="btn btn-ghost text-primary max-sm:hidden" href="#enquire">See all journeys</a>
        </div>
        <div className="rail mt-11 grid grid-cols-4 gap-5 [--rail-w:66%] max-lg:grid-cols-2 max-sm:mt-6">
          {journeys.map((j) => (
            <a key={j.title} href="#enquire" className="group no-underline">
              <div className="mb-3.5 aspect-[3/4] overflow-hidden rounded-card">
                <img
                  src={`/assets/img/photo-${j.photo}-960.webp`}
                  srcSet={j.srcset ? photoSrcSet(j.photo) : undefined}
                  sizes={j.srcset ? '(max-width:620px) 100vw, (max-width:1000px) 50vw, 33vw' : undefined}
                  width="960"
                  height={j.h}
                  alt={j.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="text-[22px]">{j.title}</h3>
              <p className="mt-1 text-sm text-muted">{j.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

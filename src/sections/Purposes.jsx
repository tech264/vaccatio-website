import { purposes, purposeSrcSet } from '../data/site'

export default function Purposes({ onPick }) {
  return (
    <section id="purpose" className="section">
      <div className="wrap">
        <div className="mb-11 flex flex-wrap max-sm:mb-6 items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Why are you travelling?</p>
            <h2>Choose the reason first.<br />We build the trip around it.</h2>
          </div>
          <p className="lead !m-0 max-w-[420px] max-sm:hidden">
            Every trip has a director behind it who knows that world: business, campuses, food or the stage.
          </p>
        </div>

        <div className="rail grid grid-cols-3 gap-5 [--rail-w:78%] max-lg:grid-cols-2">
          {purposes.map((p) => (
            <a
              key={p.key}
              href={p.href}
              onClick={() => p.purpose && onPick(p.purpose)}
              className="card-shade group relative isolate flex aspect-[4/4.4] items-end overflow-hidden rounded-card text-white no-underline max-sm:aspect-[4/5]"
            >
              <img
                src={`/assets/img/purpose-${p.key}-1000.webp`}
                srcSet={purposeSrcSet(p.key)}
                sizes="(max-width:620px) 100vw, (max-width:1000px) 50vw, 400px"
                width="1000"
                height={p.h}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-[2] size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="p-6">
                {p.badge && <span className="tag !bg-gold !text-primary-dark">{p.badge}</span>}
                <h3 className={`text-[26px] ${p.badge ? 'mt-3' : ''} max-sm:mb-3 max-sm:text-2xl`}>{p.title}</h3>
                <p className="mt-1.5 mb-3 text-[15px] text-white/82 max-sm:hidden">{p.text}</p>
                <span className="tag">{p.tag}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

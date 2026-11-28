import { reviews } from '../data/site'

/* Shown only when real Google reviews are added in src/data/site.js */
export default function Reviews() {
  if (!reviews.length) return null
  return (
    <section className="section bg-cream">
      <div className="wrap">
        <p className="eyebrow">Travellers</p>
        <h2>What our travellers say</h2>
        <div className="mt-11 grid grid-cols-3 gap-5 max-lg:grid-cols-1">
          {reviews.map((r, i) => (
            <figure key={i} className="card-gold m-0 rounded-card p-7">
              <div className="tracking-[2px] text-gold-dark" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className="mt-3 mb-[18px] text-base">{r.text}</blockquote>
              <figcaption className="text-sm font-semibold text-muted">{r.name} · {r.trip}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

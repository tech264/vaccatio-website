import { visas } from '../data/site'

export default function Visa() {
  return (
    <section id="visa">
      <div className="mx-auto grid max-w-[1152px] grid-cols-2 items-stretch overflow-hidden rounded-3xl bg-primary text-white max-[1248px]:mx-6 max-lg:grid-cols-1 max-sm:mx-4">
        <div className="p-14 max-sm:px-6 max-sm:py-8">
          <p className="eyebrow">Visa help</p>
          <h2>The visa is the hard part.<br />We have done it 5,00,000 times.</h2>
          <ul className="mt-6 mb-8 list-none p-0">
            {visas.map((v) => (
              <li key={v.country} className="flex justify-between border-b border-white/12 py-2 text-[15px]">
                {v.country} <span className="text-white/60">{v.type}</span>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary" href="#enquire">Check my visa</a>
        </div>
        <img
          src="/assets/img/photo-f178792758-500.webp"
          width="500"
          height="325"
          alt="Passport pages filled with entry stamps"
          loading="lazy"
          decoding="async"
          className="size-full min-h-[360px] object-cover max-sm:h-44 max-sm:min-h-0"
        />
      </div>
    </section>
  )
}

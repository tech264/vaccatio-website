import { steps } from '../data/site'

export default function Steps() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">How it works</p>
        <h2>From your reason to your boarding pass</h2>
        <div className="mt-12 grid grid-cols-4 gap-7 max-lg:grid-cols-2 max-sm:mt-8 max-sm:gap-x-4 max-sm:gap-y-6">
          {steps.map((s, i) => (
            <div key={s.title} className="border-t-2 border-gold pt-5">
              <span className="mb-3 block font-serif text-[40px] leading-none text-gold-dark max-sm:mb-2 max-sm:text-[30px]" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-1.5 text-[22px] max-sm:text-lg">{s.title}</h3>
              <p className="text-[15px] text-muted max-sm:hidden">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

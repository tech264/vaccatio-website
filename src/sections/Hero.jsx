import { useEffect, useRef, useState } from 'react'
import { PauseIcon, PlayIcon } from '../components/Icons'
import { finderPlaces, heroFacts, purposeOptions } from '../data/site'

const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Hero({ onPlan }) {
  const video = useRef(null)
  const [paused, setPaused] = useState(reduceMotion)
  const [purpose, setPurpose] = useState(purposeOptions[0])
  const [place, setPlace] = useState(finderPlaces[0])

  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    if (reduceMotion) v.pause()
    else v.play().catch(() => {})
  }, [])

  const toggle = () => {
    const v = video.current
    if (v.paused) { v.play(); setPaused(false) } else { v.pause(); setPaused(true) }
  }

  const label = 'flex flex-1 flex-col border-r border-line px-3.5 py-1.5 text-xs font-bold uppercase tracking-[.06em] text-muted last-of-type:border-r-0 max-sm:px-2.5 max-sm:py-1.5'
  const select = 'cursor-pointer appearance-none border-0 bg-white pt-1 font-sans text-[17px] font-semibold normal-case tracking-normal text-primary max-sm:text-[15px]'

  return (
    <section className="hero relative flex min-h-[calc(100vh-72px)] items-end overflow-hidden pb-16 text-white" aria-label="Introduction">
      {/* HERO VIDEO: Kashmir in 4K (Pexels, free licence). 3 sizes in public/assets/video:
          hero-4k.mp4 (3840x2160), hero.mp4 (1920x1080), hero-720.mp4 (1280x720) + hero-poster.jpg */}
      <video
        ref={video}
        className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload={reduceMotion ? 'none' : 'auto'}
        width="1920"
        height="1080"
        poster="/assets/video/hero-poster.jpg"
        aria-hidden="true"
      >
        <source src="/assets/video/hero-4k.mp4" type="video/mp4" media="(min-width: 1200px) and (min-resolution: 2dppx), (min-width: 2200px)" />
        <source src="/assets/video/hero.mp4" type="video/mp4" media="(min-width: 700px)" />
        <source src="/assets/video/hero-720.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade absolute inset-0" aria-hidden="true" />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? 'Play background video' : 'Pause background video'}
        className="absolute right-6 bottom-6 z-[2] grid size-11 place-items-center rounded-full border-[1.5px] border-white/60 bg-[rgba(0,40,34,.35)] text-white backdrop-blur-[6px] hover:bg-[rgba(0,40,34,.6)] max-sm:right-4 max-sm:bottom-4"
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>

      <div className="wrap relative z-[1] w-full">
        <p className="eyebrow !text-gold-light">Purpose-led travel, anywhere in the world</p>
        <h1 className="max-w-[780px] text-[clamp(44px,6.2vw,84px)] max-sm:mb-7 max-sm:text-[40px]">
          Travel with a purpose. Come back with <em className="font-normal text-gold-light italic">more than photos.</em>
        </h1>
        <p className="mt-[22px] mb-8 max-w-[560px] text-[19px] text-white/86 max-sm:hidden">
          Business, study, food and leisure trips, planned and led by four directors who travel the world themselves.
        </p>

        <form
          aria-label="Find a trip"
          onSubmit={(e) => { e.preventDefault(); onPlan({ purpose, place }) }}
          className="flex max-w-[760px] items-stretch gap-2.5 rounded-[18px] bg-white p-2.5 text-ink shadow-[0_20px_50px_rgba(0,0,0,.25)] max-sm:grid max-sm:grid-cols-2 max-sm:gap-1.5"
        >
          <label className={label}>
            I’m travelling for
            <select className={select} value={purpose} onChange={(e) => setPurpose(e.target.value)}>
              {purposeOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className={label}>
            To
            <select className={select} value={place} onChange={(e) => setPlace(e.target.value)}>
              {finderPlaces.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <button className="btn btn-primary max-sm:col-span-2 max-sm:justify-center" type="submit">Plan my trip →</button>
        </form>

        <div className="mt-9 flex flex-wrap gap-9 max-sm:mt-6 max-sm:flex-nowrap max-sm:gap-4">
          {heroFacts.map((f) => (
            <div key={f.label} className="text-sm text-white/80 max-sm:flex-1 max-sm:text-xs max-sm:leading-snug">
              <b className="block font-serif text-[30px] font-semibold text-white tabular-nums max-sm:text-[22px]">{f.value}</b>
              {f.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

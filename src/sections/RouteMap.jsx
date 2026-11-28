import { useEffect, useMemo, useRef, useState } from 'react'
import map from '../data/worldmap.json'
import { routeTrips } from '../data/site'

/* Dotted world map: a plane flies from Kerala through each trip and back,
   and each trip's card pops up as the plane lands there. */

const FLY_MS = 14000 // flying time for the whole route (before minimums)
const MIN_HOP_MS = 2000 // shortest flight between two stops
const REST_MS = 1000 // pause at each stop
const CARD_MS = 5200 // how long a card stays after the plane lands
const PIN_COLORS = ['#C9A46A', '#005A4C', '#0B6E5E', '#C9A46A', '#A8834A', '#5E6B67']

const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Curved hop between two points, bending upwards like a flight path */
function hop(a, b) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const bend = Math.min(14, Math.hypot(dx, dy) * 0.28)
  const len = Math.hypot(dx, dy) || 1
  // perpendicular, flipped so the curve bulges towards the top of the map
  let nx = -dy / len, ny = dx / len
  if (ny > 0) { nx = -nx; ny = -ny }
  return `Q ${(mx + nx * bend).toFixed(2)} ${(my + ny * bend).toFixed(2)} ${b.x} ${b.y}`
}

function PinIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  )
}
function PlaneSmall() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
    </svg>
  )
}

export default function RouteMap({ onPick }) {
  const home = map.stops.kochi
  const stops = routeTrips.map((t) => ({ ...t, ...map.stops[t.stop] }))

  // the route ends back home (Kochi) unless the last trip already is Kochi
  const endsHome = routeTrips.at(-1)?.stop === 'kochi'
  const d = useMemo(() => {
    const seq = endsHome ? [home, ...stops] : [home, ...stops, home]
    return `M ${home.x} ${home.y} ` + seq.slice(1).map((p, i) => hop(seq[i], p)).join(' ')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const pathRef = useRef(null)
  const planeRef = useRef(null)
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(() => (reduceMotion ? stops.map(() => true) : stops.map(() => false)))

  useEffect(() => {
    if (reduceMotion) return
    const path = pathRef.current
    const total = path.getTotalLength()

    // where along the route each stop is (path length at arrival)
    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    const seq = [home, ...stops]
    const at = stops.map((_, i) => {
      tmp.setAttribute('d', `M ${home.x} ${home.y} ` + seq.slice(1, i + 2).map((p, j) => hop(seq[j], p)).join(' '))
      return tmp.getTotalLength()
    })
    if (!endsHome) at.push(total)

    // timeline: each flight takes at least MIN_HOP_MS, then the plane rests at the stop
    const segs = []
    let clock = 0
    at.forEach((end, i) => {
      const from = i ? at[i - 1] : 0
      const fly = Math.max(MIN_HOP_MS, ((end - from) / total) * FLY_MS)
      const rest = i < stops.length ? REST_MS : 0
      segs.push({ from, end, t0: clock, fly, rest })
      clock += fly + rest
    })
    const loop = clock
    const arrive = stops.map((_, i) => segs[i].t0 + segs[i].fly)

    let raf = 0, start = 0, running = false, last = ''
    const frame = (now) => {
      if (!start) start = now
      const ms = (now - start) % loop
      const seg = segs.find((g) => ms < g.t0 + g.fly + g.rest) || segs[segs.length - 1]
      const k = Math.min(1, (ms - seg.t0) / seg.fly)
      const ease = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
      const len = seg.from + (seg.end - seg.from) * ease
      const p = path.getPointAtLength(len)
      const q = path.getPointAtLength(Math.min(total, len + 0.5))
      const angle = k >= 1 && len >= total - 0.5 ? 0 : (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI
      planeRef.current.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle + 90}) scale(0.16) translate(-12 -12)`)

      // a card hides when the next one appears if they are close on the map (always on phones)
      const phone = window.innerWidth <= 620
      const show = arrive.map((a, i) => {
        const since = (ms - a + loop) % loop
        const j = (i + 1) % arrive.length
        const untilNext = (arrive[j] - a + loop) % loop
        const close = phone || Math.hypot(stops[j].x - stops[i].x, stops[j].y - stops[i].y) < 22
        return since < (close ? Math.min(CARD_MS, untilNext) : CARD_MS)
      })
      const key = show.join()
      if (key !== last) { last = key; setVisible(show) }
      raf = requestAnimationFrame(frame)
    }

    // only animate while the map is on screen
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; start = 0; raf = requestAnimationFrame(frame) }
      else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf) }
    })
    io.observe(sectionRef.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const pct = (p) => ({ left: `${(p.x / map.width) * 100}%`, top: `${(p.y / map.height) * 100}%` })

  return (
    <section ref={sectionRef} className="section overflow-hidden bg-cream" aria-labelledby="route-title">
      <div className="wrap">
        <div className="text-center">
          <p className="eyebrow">One team, every country</p>
          <h2 id="route-title">
            Visa, itinerary and the people,{' '}
            <span className="relative inline-block font-normal whitespace-nowrap text-gold-dark italic">
              all sorted.
              <svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9 C 50 2, 120 2, 197 7" stroke="#C9A46A" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h2>
          <p className="lead !mx-auto max-sm:hidden">From Kerala to anywhere, planned by a director who has been there.</p>
        </div>

        {/* On phones the map is shown larger and centred on the route (the sides are cropped) */}
        <div className="relative mx-auto mt-14 max-w-[1100px] max-sm:mt-6 max-sm:-ml-[76%] max-sm:w-[180%] max-sm:max-w-none">
          <svg viewBox={`0 0 ${map.width} ${map.height}`} className="block h-auto w-full" role="img" aria-label={`World map with a flight route from Kerala to ${stops.map((s) => s.country).join(', ')}`}>
            <g fill="#E3DCC8">
              {map.points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.36" />)}
            </g>
            {map.pins.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="0.42" fill={PIN_COLORS[i % PIN_COLORS.length]} />
            ))}
            <path ref={pathRef} d={d} fill="none" stroke="#005A4C" strokeOpacity=".55" strokeWidth=".16" strokeDasharray=".7 .6" strokeLinecap="round" />
            {stops.map((s) => (
              <g key={s.stop}>
                <circle cx={s.x} cy={s.y} r="1.1" fill="#A8834A" fillOpacity=".22" />
                <circle cx={s.x} cy={s.y} r=".55" fill="#A8834A" />
              </g>
            ))}
            {/* Kerala: home */}
            <circle cx={home.x} cy={home.y} r="1.4" fill="#005A4C" fillOpacity=".15" />
            <circle cx={home.x} cy={home.y} r=".65" fill="#005A4C" />
            {/* Plane */}
            <g ref={planeRef} transform={`translate(${home.x} ${home.y}) scale(0.16) translate(-12 -12)`} className={reduceMotion ? 'hidden' : ''}>
              <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="#A8834A" />
            </g>
          </svg>

          {/* Home label */}
          <span className="pointer-events-none absolute translate-x-3 -translate-y-1/2 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold whitespace-nowrap text-white max-sm:px-2 max-sm:py-0.5 max-sm:text-[9px]" style={pct(home)}>
            Kerala
          </span>

          {/* Trip cards */}
          {stops.map((s, i) => (
            <a
              key={s.stop}
              href="#enquire"
              onClick={() => onPick(s)}
              tabIndex={visible[i] ? 0 : -1}
              aria-hidden={!visible[i]}
              style={pct(s)}
              className={`absolute w-max -translate-x-1/2 rounded-xl bg-white px-3.5 py-2.5 text-left no-underline shadow-[0_12px_30px_rgba(0,68,58,.16)] transition-[opacity,translate,scale] duration-500 max-sm:px-2.5 max-sm:py-1.5 ${
                visible[i]
                  ? 'translate-y-[calc(-100%-14px)] scale-100 opacity-100'
                  : 'pointer-events-none translate-y-[calc(-100%-4px)] scale-95 opacity-0'
              }`}
            >
              <span className="flex items-center gap-3 text-[11px] font-semibold text-muted max-sm:gap-2 max-sm:text-[9px]">
                <span className="flex items-center gap-1 text-primary-light"><PinIcon />{s.country}</span>
                <span className="flex items-center gap-1"><PlaneSmall />{s.days}</span>
              </span>
              <span className="mt-0.5 block font-serif text-[17px] leading-tight font-semibold text-primary max-sm:text-xs">{s.title}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

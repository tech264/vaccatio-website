import { useCallback, useRef, useState } from 'react'
import usePageTitle from '../components/usePageTitle'
import Hero from '../sections/Hero'
import Purposes from '../sections/Purposes'
import FeaturedTrip from '../sections/FeaturedTrip'
import DirectorsPreview from '../sections/DirectorsPreview'
import Journeys from '../sections/Journeys'
import Visa from '../sections/Visa'
import Steps from '../sections/Steps'
import RouteMap from '../sections/RouteMap'
import Reviews from '../sections/Reviews'
import Enquiry from '../sections/Enquiry'
import { purposeOptions } from '../data/site'

export default function Home() {
  usePageTitle(
    'Vaccatio · Travel with a purpose',
    'Holidays, business, study and food trips anywhere in the world, planned and led by people who travel themselves.',
  )

  /* The enquiry form is filled from the hero finder, the purpose cards and the country picker */
  const [form, setForm] = useState({ name: '', tel: '', purpose: purposeOptions[0], where: '', when: '' })
  const setField = useCallback((k, v) => setForm((f) => ({ ...f, [k]: v })), [])
  const nameRef = useRef(null)

  const planFromHero = ({ purpose, place }) => {
    setForm((f) => ({ ...f, purpose, where: place === 'Anywhere' ? '' : place }))
    document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 500)
  }

  return (
    <>
      <Hero onPlan={planFromHero} />
      <Purposes onPick={(p) => setField('purpose', p)} />
      <FeaturedTrip onCountry={(c) => setField('where', c)} onPlan={() => setField('purpose', 'Business discovery')} />
      <DirectorsPreview />
      <Journeys />
      <Visa />
      <Steps />
      <RouteMap onPick={(t) => setForm((f) => ({ ...f, purpose: t.purpose, where: t.where }))} />
      <Reviews />
      <Enquiry form={form} setField={setField} nameRef={nameRef} />
    </>
  )
}

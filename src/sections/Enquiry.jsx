import { useState } from 'react'
import { purposeOptions } from '../data/site'
import { waLink } from '../lib/whatsapp'

/* The form never stores anything: it builds a WhatsApp message and opens it. */
export default function Enquiry({ form, setField, nameRef }) {
  const [errors, setErrors] = useState({ name: '', tel: '' })

  const change = (e) => {
    setField(e.target.name, e.target.value)
    if (errors[e.target.name]) setErrors((x) => ({ ...x, [e.target.name]: '' }))
  }

  const submit = (e) => {
    e.preventDefault()
    const next = {
      name: form.name.trim() ? '' : 'Enter your name',
      tel: form.tel.replace(/\D/g, '').length >= 10 ? '' : 'Enter a phone number with at least 10 digits',
    }
    setErrors(next)
    if (next.name || next.tel) {
      e.currentTarget.elements[next.name ? 'name' : 'tel'].focus()
      return
    }
    const lines = [
      "Hi Vaccatio, I'd like to plan a trip.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.tel.trim()}`,
      `Purpose: ${form.purpose}`,
    ]
    if (form.where.trim()) lines.push(`Where: ${form.where.trim()}`)
    if (form.when.trim()) lines.push(`When: ${form.when.trim()}`)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  const label = 'flex flex-col gap-1.5 text-[13px] font-bold text-primary'
  const err = 'text-[13px] font-semibold text-error empty:hidden'

  return (
    <section id="enquire" className="section">
      <div className="wrap grid grid-cols-2 items-center gap-14 max-lg:grid-cols-1">
        <div>
          <p className="eyebrow">Plan your trip</p>
          <h2>Tell us your reason.<br />We’ll reply within a day.</h2>
          <p className="lead max-sm:hidden">Or message us on WhatsApp and talk to a real person, in Malayalam or English.</p>
          <a className="btn btn-wa mt-7 max-sm:mt-5 !px-6 !py-[15px] !text-[15px]" href={waLink('Hi Vaccatio, I’d like to plan a trip.')} target="_blank" rel="noopener">
            Chat on WhatsApp
          </a>
        </div>

        <form noValidate onSubmit={submit} className="grid grid-cols-2 gap-4 rounded-[20px] bg-cream p-8 max-sm:grid-cols-1 max-sm:p-[22px]">
          <label className={label}>
            Your name
            <input ref={nameRef} className="field" name="name" autoComplete="name" placeholder="Arjun Menon…" required
              value={form.name} onChange={change} aria-invalid={!!errors.name} aria-describedby="err-name" />
            <span className={err} id="err-name" aria-live="polite">{errors.name}</span>
          </label>
          <label className={label}>
            Phone
            <input className="field" name="tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98xxx xxxxx" required
              value={form.tel} onChange={change} aria-invalid={!!errors.tel} aria-describedby="err-tel" />
            <span className={err} id="err-tel" aria-live="polite">{errors.tel}</span>
          </label>
          <label className={label}>
            Purpose
            <select className="field" name="purpose" value={form.purpose} onChange={change}>
              {purposeOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className={label}>
            Where to
            <input className="field" name="where" autoComplete="off" placeholder="France…" value={form.where} onChange={change} />
          </label>
          <label className={`${label} col-span-full`}>
            When
            <input className="field" name="when" autoComplete="off" placeholder="March 2027…" value={form.when} onChange={change} />
          </label>
          <button className="btn btn-primary col-span-full justify-center" type="submit">Send on WhatsApp</button>
          <p className="col-span-full text-[13px] font-medium text-muted">
            Your enquiry opens in WhatsApp, ready to send. Nothing is stored on this website.
          </p>
        </form>
      </div>
    </section>
  )
}

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import usePageTitle from '../components/usePageTitle'
import { pexelsPhotos, pexelsVideo, wikimedia } from '../data/credits'

function List({ items }) {
  return items.map(([label, href], i) => (
    <span key={href}>
      <a href={href}>{label}</a>
      {i < items.length - 1 ? ', ' : ''}
    </span>
  ))
}

export default function Credits() {
  usePageTitle('Photo credits · Vaccatio')
  useEffect(() => {
    const m = document.createElement('meta')
    m.name = 'robots'
    m.content = 'noindex'
    document.head.appendChild(m)
    return () => m.remove()
  }, [])

  return (
    <div className="min-h-screen bg-cream text-base leading-[1.7] [&_a]:text-primary-light [&_a]:underline">
      <main className="mx-auto max-w-[760px] px-5 py-14">
        <p><Link to="/">← Back to Vaccatio</Link></p>
        <h1 className="my-5 text-[32px] text-primary">Photo credits</h1>
        <p>
          Photographs on this site come from Wikimedia Commons and are used under the licences below. Some have been cropped, resized or colour-adjusted.
        </p>
        <ul className="mt-4 list-disc pl-6 [&_li]:mb-2.5">
          {wikimedia.map((c) => (
            <li key={c.title}>
              <a href={c.href}>{c.title}</a> by {c.by}, <a href={c.licenceHref}>{c.licence}</a>
            </li>
          ))}
          <li>
            Homepage video: Kashmir footage from <a href="https://www.pexels.com/search/videos/kashmir/">Pexels</a> (free to use under the{' '}
            <a href="https://www.pexels.com/license/">Pexels licence</a>). Clips: <List items={pexelsVideo} />.
          </li>
          <li>
            “Why are you travelling?” card photos from <a href="https://www.pexels.com/license/">Pexels</a> (free to use): <List items={pexelsPhotos} />.
          </li>
        </ul>
      </main>
    </div>
  )
}

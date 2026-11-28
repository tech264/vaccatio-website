import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/* Scrolls to #section links (also across pages) and to the top on page change. */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const lastPath = useRef(pathname)

  useEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: samePage ? 'smooth' : 'auto' })
        return
      }
    }
    if (!samePage) window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

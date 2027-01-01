import { useEffect, useState } from 'react'
import { prepare } from './prepare'

/** Adres #/hayvanlar biçiminde; böylece telefonun geri tuşu da çalışır. */
export const readRoute = () => window.location.hash.replace(/^#\/?/, '')

/** Yeni ekrana, çizimleri hazır olunca geçer. */
export function useRoute() {
  const [route, setRoute] = useState(readRoute)
  useEffect(() => {
    let current = true
    const onChange = async () => {
      const next = readRoute()
      await prepare(next, 1200)
      // Beklerken başka yere gidildiyse bu geçişi bırak.
      if (!current || next !== readRoute()) return
      setRoute(next)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => {
      current = false
      window.removeEventListener('hashchange', onChange)
    }
  }, [])
  return route
}

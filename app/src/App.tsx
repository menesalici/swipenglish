import { useEffect, useState } from 'react'
import { Deck } from './components/Deck'
import { Home } from './components/Home'
import { categories } from './data/cards'
import { loadDirection, loadKnown, saveDirection, saveKnown, type Direction } from './storage'

/** Adres #/hayvanlar biçiminde; böylece telefonun geri tuşu da çalışır. */
function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '')
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function App() {
  const route = useRoute()
  const [direction, setDirection] = useState<Direction>(loadDirection)
  const [known, setKnown] = useState<Set<string>>(loadKnown)
  const category = categories.find((c) => c.id === route)

  useEffect(() => saveDirection(direction), [direction])
  useEffect(() => saveKnown(known), [known])

  const mark = (id: string, isKnown: boolean) =>
    setKnown((previous) => {
      const next = new Set(previous)
      if (isKnown) next.add(id)
      else next.delete(id)
      return next
    })

  return category ? (
    <Deck key={category.id} category={category} direction={direction} onMark={mark} />
  ) : (
    <Home known={known} direction={direction} onDirection={setDirection} />
  )
}

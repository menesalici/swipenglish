import { useCallback, useEffect, useState } from 'react'
import { Deck } from './components/Deck'
import { Home } from './components/Home'
import { categories } from './data/cards'
import {
  loadDecks, loadDirection, loadKnown, saveDecks, saveDirection, saveKnown, type Direction, type OpenDeck,
} from './storage'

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
  const [decks, setDecks] = useState<OpenDeck[]>(loadDecks)
  const category = categories.find((c) => c.id === route)

  useEffect(() => saveDirection(direction), [direction])
  useEffect(() => saveKnown(known), [known])
  useEffect(() => saveDecks(decks), [decks])

  const mark = (id: string, isKnown: boolean) =>
    setKnown((previous) => {
      const next = new Set(previous)
      if (isKnown) next.add(id)
      else next.delete(id)
      return next
    })

  /** Yarım desteyi listenin başına koyar; deste bittiyse ya da yeni başladıysa listeden çıkarır. */
  const keepDeck = useCallback((id: string, open: OpenDeck | null) =>
    setDecks((previous) => {
      const others = previous.filter((d) => d.category.id !== id)
      if (open) return [open, ...others]
      return others.length === previous.length ? previous : others
    }), [])

  return category ? (
    <Deck
      key={category.id}
      category={category}
      saved={decks.find((d) => d.category.id === category.id)}
      direction={direction}
      onMark={mark}
      onKeep={keepDeck}
    />
  ) : (
    <Home known={known} decks={decks} direction={direction} onDirection={setDirection} />
  )
}

import { useCallback, useEffect, useState } from 'react'
import { Deck } from './components/Deck'
import { Exam } from './components/Exam'
import { Grammar } from './components/Grammar'
import { Home } from './components/Home'
import { Phrases, School, ThemePage } from './components/Lists'
import { Tabs } from './components/Tabs'
import { Write } from './components/Write'
import { decks as allDecks, themes } from './data/school'
import { useRoute } from './route'
import {
  loadDecks, loadDirection, loadKnown, loadWritten, saveDecks, saveDirection, saveKnown, saveWritten,
  type Direction, type OpenDeck,
} from './storage'

const toggle = (set: Set<string>, id: string, on: boolean) => {
  const next = new Set(set)
  if (on) next.add(id)
  else next.delete(id)
  return next
}

export function App() {
  const route = useRoute()
  const [direction, setDirection] = useState<Direction>(loadDirection)
  const [known, setKnown] = useState<Set<string>>(loadKnown)
  const [written, setWritten] = useState<Set<string>>(loadWritten)
  const [decks, setDecks] = useState<OpenDeck[]>(loadDecks)

  useEffect(() => saveDirection(direction), [direction])
  useEffect(() => saveKnown(known), [known])
  useEffect(() => saveWritten(written), [written])
  useEffect(() => saveDecks(decks), [decks])

  const mark = (id: string, isKnown: boolean) => setKnown((set) => toggle(set, id, isKnown))
  const markWritten = useCallback((id: string) => {
    setWritten((set) => toggle(set, id, true))
    setKnown((set) => toggle(set, id, true))
  }, [])

  /** Yarım desteyi listenin başına koyar; deste bittiyse ya da yeni başladıysa listeden çıkarır. */
  const keepDeck = useCallback((id: string, open: OpenDeck | null) =>
    setDecks((previous) => {
      const others = previous.filter((d) => d.category.id !== id)
      if (open) return [open, ...others]
      return others.length === previous.length ? previous : others
    }), [])

  const [door, grade, no, step] = route.split('/')
  const theme = themes.find((t) => t.grade === Number(grade) && t.no === Number(no))
  const themeHref = `#/okul/${grade}/${no}`

  const category = allDecks.find((c) => c.id === route)
  if (category) {
    return (
      <Deck
        key={category.id}
        category={category}
        back={door === 'okul' ? themeHref : category.cards[0]!.slots ? '#/kaliplar' : '#/'}
        next={step === 'kelimeler' ? { href: `${themeHref}/yaz`, label: 'Şimdi yazarak dene' } : undefined}
        saved={decks.find((d) => d.category.id === category.id)}
        direction={direction}
        onMark={mark}
        onKeep={keepDeck}
      />
    )
  }
  if (door === 'okul' && theme?.content) {
    if (step === 'yaz') return <Write cards={theme.content.words.cards} known={known} written={written} back={themeHref} onWritten={markWritten} />
    if (step === 'gramer') return <Grammar topics={theme.content.grammar} back={themeHref} />
    if (step === 'yazili') return <Exam exam={theme.content.exam} back={themeHref} />
    return <ThemePage theme={theme} known={known} written={written} />
  }

  return (
    <>
      {door === 'kaliplar' ? <Phrases known={known} />
        : door === 'okul' ? <School grade={Number(grade) || 5} known={known} />
          : <Home known={known} decks={decks} direction={direction} onDirection={setDirection} />}
      <Tabs door={door === 'kaliplar' || door === 'okul' ? door : ''} />
    </>
  )
}

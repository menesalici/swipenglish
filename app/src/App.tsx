import { useCallback, useEffect, useState } from 'react'
import { Deck } from './components/Deck'
import { Exam } from './components/Exam'
import { Goal } from './components/Goal'
import { Grammar } from './components/Grammar'
import { Home } from './components/Home'
import { Phrases, School, ThemePage, WordGroups } from './components/Lists'
import { Reading } from './components/Reading'
import { Tabs } from './components/Tabs'
import { Write } from './components/Write'
import { decks as allDecks, themes } from './data/school'
import { useRoute } from './route'
import {
  loadDecks, loadGoal, loadKnown, loadWritten, saveDecks, saveGoal, saveKnown, saveWritten,
  type Goal as GoalValue, type OpenDeck,
} from './storage'

const toggle = (set: Set<string>, id: string, on: boolean) => {
  const next = new Set(set)
  if (on) next.add(id)
  else next.delete(id)
  return next
}

export function App() {
  const route = useRoute()
  const [goal, setGoal] = useState<GoalValue | null>(loadGoal)
  const [known, setKnown] = useState<Set<string>>(loadKnown)
  const [written, setWritten] = useState<Set<string>>(loadWritten)
  const [decks, setDecks] = useState<OpenDeck[]>(loadDecks)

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

  const chooseGoal = (next: GoalValue) => {
    saveGoal(next)
    setGoal(next)
    window.location.hash = '#/'
  }

  const [door, grade, no, step, part] = route.split('/')
  const theme = themes.find((t) => t.grade === Number(grade) && t.no === Number(no))
  const themeHref = `#/okul/${grade}/${no}`

  // Bölünmüş temada kelimeler küçük destelerdir: çevir, yaz, sıradaki bölüme geç.
  const parts = theme?.content?.groups?.flatMap((g) => g.decks)
  const at = parts?.findIndex((d) => d.id === `okul/${grade}/${no}/kelimeler/${part}`) ?? -1
  const following = at >= 0 ? parts![at + 1] : undefined

  const category = allDecks.find((c) => c.id === route)
  if (category) {
    return (
      <Deck
        key={category.id}
        category={category}
        back={at >= 0 ? `${themeHref}/kelimeler` : door === 'okul' ? themeHref : category.cards[0]!.slots ? '#/kaliplar' : '#/konular'}
        next={step === 'kelimeler' ? { href: `${themeHref}/yaz${part ? `/${part}` : ''}`, label: 'Şimdi yazarak dene' } : undefined}
        saved={decks.find((d) => d.category.id === category.id)}
        onMark={mark}
        onKeep={keepDeck}
      />
    )
  }
  if (door === 'okul' && theme?.content) {
    if (step === 'kelimeler' && theme.content.groups) return <WordGroups theme={theme} known={known} written={written} />
    if (step === 'yaz') {
      return (
        <Write
          key={route}
          title={parts?.[at]?.name}
          cards={(parts?.[at] ?? theme.content.words).cards}
          known={known}
          written={written}
          back={at >= 0 ? `${themeHref}/kelimeler` : themeHref}
          next={following && { href: `#/${following.id}`, label: `Sıradaki: ${following.name}` }}
          onWritten={markWritten}
        />
      )
    }
    if (step === 'gramer') return <Grammar key={route} topics={theme.content.grammar} back={themeHref} next={theme.content.reading ? 'okuma' : 'yazili'} />
    if (step === 'okuma' && theme.content.reading) return <Reading key={route} reading={theme.content.reading} back={themeHref} />
    if (step === 'yazili') return <Exam key={route} exam={theme.content.exam} back={themeHref} />
    return <ThemePage theme={theme} known={known} written={written} />
  }

  if (door === 'hedef' || (!route && goal === null)) return <Goal goal={goal} onGoal={chooseGoal} />

  // Boş adres, seçime göre kendi ana ekranını açar.
  const student = typeof goal === 'number'
  const tab = door === 'kaliplar' || door === 'okul' || door === 'konular' ? door : student ? 'okul' : 'konular'
  return (
    <>
      {tab === 'kaliplar' ? <Phrases known={known} />
        : tab === 'okul' ? <School grade={Number(grade) || (student ? goal : 5)} goal={goal} known={known} />
          : <Home known={known} decks={decks} goal={goal} />}
      <Tabs door={tab} student={student || tab === 'okul'} />
    </>
  )
}

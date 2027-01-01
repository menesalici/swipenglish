import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { artFile, artNames, type Card, type Category } from '../data/cards'
import { speak } from '../speak'
import type { Direction } from '../storage'
import { FlashCard } from './FlashCard'
import { BackIcon, CheckIcon, RepeatIcon } from './icons'

const SWIPE_DISTANCE = 90
const TAP_DISTANCE = 8
const LEAVE_MS = 240

interface Props {
  category: Category
  direction: Direction
  onMark: (id: string, known: boolean) => void
}

export function Deck({ category, direction, onMark }: Props) {
  const [cards, setCards] = useState<Card[]>(category.cards)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [again, setAgain] = useState<Card[]>([])
  const [drag, setDrag] = useState(0)
  const [leaving, setLeaving] = useState<-1 | 0 | 1>(0)
  const start = useRef<{ x: number; y: number; id: number } | null>(null)

  const card = cards[index]
  const next = cards[index + 1]

  const answer = useCallback((isKnown: boolean) => {
    if (!card || leaving) return
    setLeaving(isKnown ? 1 : -1)
    onMark(card.id, isKnown)
    if (!isKnown) setAgain((list) => [...list, card])
  }, [card, leaving, onMark])

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => {
      setIndex((i) => i + 1)
      setFlipped(false)
      setDrag(0)
      setLeaving(0)
    }, LEAVE_MS)
    return () => clearTimeout(timer)
  }, [leaving])

  // Sıradaki kartların çizimlerini önceden yükle.
  useEffect(() => {
    cards.slice(index + 1, index + 4).flatMap((c) => artNames(c.art)).forEach((name) => {
      new Image().src = `/art/${artFile(name)}`
    })
  }, [cards, index])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest('button, a') && (event.key === ' ' || event.key === 'Enter')) return
      if (event.key === 'ArrowRight') answer(true)
      else if (event.key === 'ArrowLeft') answer(false)
      else if (event.key === ' ' && card && !leaving) {
        event.preventDefault()
        setFlipped((f) => !f)
      } else if (event.key.toLowerCase() === 's' && card) speak(card)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer, card, leaving])

  const restart = (list: Card[]) => {
    setCards(list)
    setIndex(0)
    setAgain([])
    setFlipped(false)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (leaving || start.current || e.button !== 0) return
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (start.current?.id === e.pointerId) setDrag(e.clientX - start.current.x)
  }
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const from = start.current
    if (from?.id !== e.pointerId) return
    start.current = null
    const dx = e.clientX - from.x
    if (Math.abs(dx) >= SWIPE_DISTANCE) return answer(dx > 0)
    setDrag(0)
    if (Math.hypot(dx, e.clientY - from.y) < TAP_DISTANCE) setFlipped((f) => !f)
  }
  const onPointerCancel = () => {
    start.current = null
    setDrag(0)
  }

  const offset = leaving ? `${leaving * 130}vw` : `${drag}px`
  const tilt = leaving ? leaving * 18 : drag / 18
  const hint = leaving || Math.max(-1, Math.min(1, drag / SWIPE_DISTANCE))

  return (
    <main className="deck">
      <header className="deck-head">
        <a className="icon-button" href="#/" aria-label="Kategorilere dön"><BackIcon /></a>
        <h1>{category.name}</h1>
        <span className="counter">{Math.min(index + 1, cards.length)}/{cards.length}</span>
        <span className="bar" aria-hidden="true"><i style={{ width: `${(index / cards.length) * 100}%` }} /></span>
      </header>

      {card ? (
        <>
          <div className="stage">
            {next && (
              <div className="slot under" key={`${next.id}-${index + 1}`} aria-hidden="true" inert>
                <FlashCard card={next} direction={direction} flipped={false} />
              </div>
            )}
            <div
              key={`${card.id}-${index}`}
              className={`slot top${start.current ? ' dragging' : ''}`}
              style={{ transform: `translateX(${offset}) rotate(${tilt}deg)` }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
            >
              <FlashCard card={card} direction={direction} flipped={flipped} />
              <span className="stamp yes" style={{ opacity: Math.max(0, hint) }} aria-hidden="true">Biliyorum</span>
              <span className="stamp no" style={{ opacity: Math.max(0, -hint) }} aria-hidden="true">Tekrar</span>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {(direction === 'en-tr') !== flipped ? card.en : card.tr}
          </p>
          <nav className="actions" aria-label="Kart işlemleri">
            <button className="action no" onClick={() => answer(false)}><RepeatIcon />Tekrar</button>
            <button className="action flip" onClick={() => setFlipped((f) => !f)}>Çevir</button>
            <button className="action yes" onClick={() => answer(true)}><CheckIcon />Biliyorum</button>
          </nav>
        </>
      ) : (
        <section className="finish">
          <h2>{again.length === 0 ? 'Hepsini bildin!' : 'Deste bitti'}</h2>
          <p>{cards.length} karttan {cards.length - again.length} tanesini bildin.</p>
          {again.length > 0 && (
            <>
              <ul className="again">
                {again.map((c) => <li key={c.id}><b lang="en">{c.en}</b> {c.tr}</li>)}
              </ul>
              <button className="primary" onClick={() => restart(again)}>Bu {again.length} kartı tekrar et</button>
            </>
          )}
          <button className={again.length ? 'secondary' : 'primary'} onClick={() => restart(category.cards)}>Baştan başla</button>
          <a className="secondary" href="#/">Başka kategori seç</a>
        </section>
      )}
    </main>
  )
}

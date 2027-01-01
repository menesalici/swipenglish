import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import type { Card, Category } from '../data/cards'
import { loadArt } from '../prepare'
import { speak } from '../speak'
import type { Direction, OpenDeck } from '../storage'
import { CardArt } from './CardArt'
import { FlashCard } from './FlashCard'
import { BackIcon, CheckIcon, RepeatIcon } from './icons'

const SWIPE_DISTANCE = 90
const TAP_DISTANCE = 8
const LEAVE_MS = 240
/** Öndeki kart, altından görünen sıradaki kart ve görünmeden hazırlanan bir kart daha. */
const VISIBLE = 3

interface Props {
  category: Category
  /** Geri düğmesinin adresi. */
  back: string
  /** Deste bitince önerilen çalışma. */
  next: { href: string; label: string } | undefined
  /** Bu deste yarım kaldıysa kaldığı yer. */
  saved: OpenDeck | undefined
  direction: Direction
  onMark: (id: string, known: boolean) => void
  onKeep: (id: string, open: OpenDeck | null) => void
}

export function Deck({ category, back, next, saved, direction, onMark, onKeep }: Props) {
  const [cards, setCards] = useState<Card[]>(saved?.cards ?? category.cards)
  const [index, setIndex] = useState(saved?.index ?? 0)
  const [round, setRound] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [again, setAgain] = useState<Card[]>(saved?.again ?? [])
  const [drag, setDrag] = useState(0)
  const [leaving, setLeaving] = useState<-1 | 0 | 1>(0)
  const start = useRef<{ x: number; y: number; id: number } | null>(null)

  const card = cards[index]
  // Türkçeden İngilizceye çalışırken ses, kart dönmeden cevabı ele vermesin.
  const canListen = direction === 'en-tr' || flipped

  const answer = useCallback((isKnown: boolean) => {
    if (!card || leaving) return
    setLeaving(isKnown ? 1 : -1)
    onMark(card.id, isKnown)
  }, [card, leaving, onMark])

  useEffect(() => {
    if (!leaving || !card) return
    const timer = setTimeout(() => {
      if (leaving < 0) setAgain((list) => [...list, card])
      setIndex((i) => i + 1)
      setFlipped(false)
      setDrag(0)
      setLeaving(0)
    }, LEAVE_MS)
    return () => clearTimeout(timer)
  }, [leaving, card])

  // Yarım kalan desteyi hatırla; biten ya da hiç başlanmamış desteyi unut.
  useEffect(() => {
    onKeep(category.id, index > 0 && index < cards.length ? { category, cards, index, again } : null)
  }, [category, cards, index, again, onKeep])

  // Sıradaki kartların çizimlerini önceden yükle.
  useEffect(() => {
    void loadArt(cards.slice(index, index + 6))
  }, [cards, index])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && event.target.closest('button, a') && (event.key === ' ' || event.key === 'Enter')) return
      if (event.key === 'ArrowRight') answer(true)
      else if (event.key === 'ArrowLeft') answer(false)
      else if (event.key === ' ' && card && !leaving) {
        event.preventDefault()
        setFlipped((f) => !f)
      } else if (event.key.toLowerCase() === 's' && card && canListen) speak(card)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer, card, leaving, canListen])

  const restart = (list: Card[]) => {
    setCards(list)
    setRound((r) => r + 1)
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

  const shift = leaving ? `${leaving * 130}vw` : `${drag}px`
  const tilt = leaving ? leaving * 18 : drag / 18
  const hint = leaving || Math.max(-1, Math.min(1, drag / SWIPE_DISTANCE))

  const learned = index - again.length
  const last = (again[0] ?? cards.at(-1))!

  return (
    <main className="deck">
      <header className="deck-head">
        <a className="icon-button" href={back} aria-label="Geri dön"><BackIcon /></a>
        <h1>{category.name}</h1>
        {card && <span aria-label={`${cards.length} karttan ${index + 1}. kart`}>{index + 1}/{cards.length}</span>}
        <div className="bar" aria-hidden="true"><i style={{ width: `${(index / cards.length) * 100}%` }} /></div>
      </header>

      {card ? (
        <>
          <div className="stage">
            {cards.slice(index, index + VISIBLE).map((c, offset) => {
              const i = index + offset
              const top = offset === 0
              // Öndeki kart giderken sıradaki kart büyüyüp öne geçer.
              const rising = offset === 1 && leaving !== 0
              const face = <FlashCard card={c} direction={direction} flipped={top && flipped} />
              return top ? (
                <div
                  key={`${round}-${i}`}
                  className={`slot top${start.current ? ' dragging' : ''}`}
                  style={{ zIndex: VISIBLE, transform: `translateX(${shift}) rotate(${tilt}deg)` }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerCancel}
                >
                  {face}
                  <span className="stamp yes" style={{ opacity: Math.max(0, hint) }} aria-hidden="true">Biliyorum</span>
                  <span className="stamp no" style={{ opacity: Math.max(0, -hint) }} aria-hidden="true">Tekrar</span>
                </div>
              ) : (
                <div
                  key={`${round}-${i}`}
                  className={`slot${rising ? '' : ' under'}${offset > 1 ? ' waiting' : ''}`}
                  style={{ zIndex: VISIBLE - offset }}
                  aria-hidden="true"
                  inert
                >
                  {face}
                </div>
              )
            })}
            {/* Dokunma karta gider; bu düğme klavye ve ekran okuyucu içindir. */}
            <button className="slot flip" aria-label="Kartı çevir" onClick={() => { if (!leaving) setFlipped((f) => !f) }} />
          </div>
          <p className="sr-only" aria-live="polite">
            {(direction === 'en-tr') !== flipped ? card.en : card.tr}
          </p>
          <nav className="piles" aria-label="Kart işlemleri">
            <button className="pile no" onClick={() => answer(false)}>
              <RepeatIcon />Tekrar{again.length > 0 && <small>{again.length}</small>}
            </button>
            <button className="pile yes" onClick={() => answer(true)}>
              <CheckIcon />Biliyorum{learned > 0 && <small>{learned}</small>}
            </button>
          </nav>
        </>
      ) : (
        <section className={`finish${again.length ? ' has-again' : ''}`}>
          <div className="finish-body">
            <div className={`finish-art c-${last.color}`} aria-hidden="true"><CardArt art={last.art ?? category.icon} /></div>
            <h2>{again.length === 0 ? 'Hepsini bildin!' : 'Deste bitti'}</h2>
            <p>{cards.length} karttan {learned} tanesini bildin.</p>
            {again.length > 0 && (
              <ul className="again">
                {again.map((c) => <li key={c.id}><b lang="en">{c.en}</b> {c.tr}</li>)}
              </ul>
            )}
          </div>
          <div className="finish-actions">
            {again.length > 0 && <button className="primary" onClick={() => restart(again)}>Bu {again.length} kartı tekrar et</button>}
            {next && again.length === 0 && <a className="primary" href={next.href}>{next.label}</a>}
            <button className={again.length || next ? 'secondary' : 'primary'} onClick={() => restart(category.cards)}>Baştan başla</button>
            <a className="secondary" href={back}>{next ? 'Temaya dön' : 'Başka deste seç'}</a>
          </div>
        </section>
      )}
    </main>
  )
}

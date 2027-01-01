import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { artFile, artNames, type Card, type Category } from '../data/cards'
import { speak } from '../speak'
import type { Direction, OpenDeck } from '../storage'
import { Fan } from './Fan'
import { FlashCard } from './FlashCard'
import { BackIcon, CheckIcon, RepeatIcon, SpeakerIcon } from './icons'

const SWIPE_DISTANCE = 90
const TAP_DISTANCE = 8
const LEAVE_MS = 240

interface Props {
  category: Category
  /** Bu deste yarım kaldıysa kaldığı yer. */
  saved: OpenDeck | undefined
  direction: Direction
  onMark: (id: string, known: boolean) => void
  onKeep: (id: string, open: OpenDeck | null) => void
}

export function Deck({ category, saved, direction, onMark, onKeep }: Props) {
  const [cards, setCards] = useState<Card[]>(saved?.cards ?? category.cards)
  const [index, setIndex] = useState(saved?.index ?? 0)
  const [flipped, setFlipped] = useState(false)
  const [again, setAgain] = useState<Card[]>(saved?.again ?? [])
  const [drag, setDrag] = useState(0)
  const [leaving, setLeaving] = useState<-1 | 0 | 1>(0)
  const start = useRef<{ x: number; y: number; id: number } | null>(null)

  const card = cards[index]
  // Türkçeden İngilizceye çalışırken ses, kart dönmeden cevabı ele vermesin.
  const canListen = direction === 'en-tr' || flipped
  const next = cards[index + 1]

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
      } else if (event.key.toLowerCase() === 's' && card && canListen) speak(card)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer, card, leaving, canListen])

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

  const left = cards.length - index
  const learned = index - again.length

  return (
    <main className="deck">
      <header className="deck-head">
        <a className="icon-button" href="#/" aria-label="Destelere dön"><BackIcon /></a>
        <div>
          <h1>{category.name}</h1>
          {card && <p aria-label={`${cards.length} karttan ${index + 1}. kart`}>{index + 1}/{cards.length}</p>}
        </div>
        {card && (
          <button className="icon-button speak" aria-label={`${canListen ? card.en : 'İngilizce'} kelimesini dinle`} disabled={!canListen} onClick={() => speak(card)}>
            <SpeakerIcon />
          </button>
        )}
      </header>

      {card ? (
        <>
          <div className="stage">
            {left > 2 && <div className="slot pile-red card-back" aria-hidden="true" />}
            {left > 1 && <div className="slot pile-pale" aria-hidden="true" />}
            {next && (
              <div className="slot" key={`${next.id}-${index + 1}`} aria-hidden="true">
                <FlashCard card={next} position={index + 2} icon={category.icon} direction={direction} flipped={false} />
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
              <FlashCard card={card} position={index + 1} icon={category.icon} direction={direction} flipped={flipped} />
              <span className="stamp yes" style={{ opacity: Math.max(0, hint) }} aria-hidden="true">Biliyorum</span>
              <span className="stamp no" style={{ opacity: Math.max(0, -hint) }} aria-hidden="true">Tekrar</span>
            </div>
            {/* Dokunma karta gider; bu düğme klavye ve ekran okuyucu içindir. */}
            <button className="slot flip" aria-label="Kartı çevir" onClick={() => { if (!leaving) setFlipped((f) => !f) }} />
          </div>
          <p className="sr-only" aria-live="polite">
            {(direction === 'en-tr') !== flipped ? card.en : card.tr}
          </p>
          <nav className="piles" aria-label="Kart işlemleri">
            <button className="pile no" onClick={() => answer(false)}>
              <span><RepeatIcon />Tekrar</span><small>{again.length} kart</small>
            </button>
            <button className="pile yes" onClick={() => answer(true)}>
              <span><CheckIcon />Biliyorum</span><small>{learned} kart</small>
            </button>
          </nav>
        </>
      ) : (
        <section className="finish">
          <Fan side={(again[1] ?? cards.at(-2) ?? cards[0])!} front={(again[0] ?? cards.at(-1))!} direction={direction} />
          <h2>{again.length === 0 ? 'Hepsini bildin!' : 'Deste bitti'}</h2>
          <p>{cards.length} karttan {learned} tanesini bildin.</p>
          {again.length > 0 && (
            <>
              <ul className="again">
                {again.map((c) => <li key={c.id}><b lang="en">{c.en}</b> {c.tr}</li>)}
              </ul>
              <button className="primary" onClick={() => restart(again)}>Bu {again.length} kartı tekrar et</button>
            </>
          )}
          <button className={again.length ? 'secondary' : 'primary'} onClick={() => restart(category.cards)}>Baştan başla</button>
          <a className="secondary" href="#/">Başka deste seç</a>
        </section>
      )}
    </main>
  )
}

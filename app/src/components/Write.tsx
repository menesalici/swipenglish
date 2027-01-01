import { useEffect, useRef, useState } from 'react'
import type { Card } from '../data/cards'
import { loadArt } from '../prepare'
import { speak } from '../speak'
import { CardArt } from './CardArt'
import { BackIcon } from './icons'

const ROUND = 8
/** Büyük harf, nokta, kesme işaretinin türü ve baştaki a/an/the/to cevabı yanlış yapmaz. */
const clean = (text: string) => text.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?]/g, '').replace(/[\s-]+/g, ' ').trim().replace(/^(a|an|the|to) (?=.)/, '')

/** Türkçesini ve resmini görüp İngilizcesini yazma. Önce tanınan ama henüz yazılamayan kelimeler gelir. */
export function Write({ title, cards, known, written, back, next: after, onWritten }: {
  /** Yalnızca bir bölüm yazılıyorsa onun adı. */
  title: string | undefined
  cards: Card[]; known: Set<string>; written: Set<string>; back: string
  /** Bütün kelimeler yazılınca önerilen bölüm. */
  next: { href: string; label: string } | undefined
  onWritten: (id: string) => void
}) {
  const choose = () => {
    const rank = (card: Card) => (written.has(card.id) ? 2 : known.has(card.id) ? 0 : 1)
    return [...cards].sort((a, b) => rank(a) - rank(b)).slice(0, ROUND)
  }
  const [list, setList] = useState(choose)
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [hints, setHints] = useState(0)
  const [result, setResult] = useState<'yes' | 'no' | null>(null)
  const [right, setRight] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const card = list[index]
  const left = cards.filter((c) => !written.has(c.id)).length

  useEffect(() => void loadArt(list), [list])

  const next = () => {
    setIndex((i) => i + 1)
    setText('')
    setHints(0)
    setResult(null)
    input.current?.focus()
  }
  const check = () => {
    if (!card) return
    const ok = clean(text) === clean(card.en)
    setResult(ok ? 'yes' : 'no')
    speak(card)
    if (ok) {
      setRight((n) => n + 1)
      onWritten(card.id)
    }
  }
  const gap = card?.ex?.[0].replace(new RegExp(`\\b${card.en}\\b`, 'i'), '_____')

  return (
    <main className="task">
      <header className="task-head">
        <a className="icon-button" href={back} aria-label="Geri dön"><BackIcon /></a>
        <h1>{title ?? 'Yazarak dene'}</h1>
        <span>{Math.min(index + 1, list.length)}/{list.length}</span>
        <div className="bar" aria-hidden="true"><i style={{ width: `${(index / list.length) * 100}%` }} /></div>
      </header>
      {card ? (
        <form
          className="task-body"
          onSubmit={(e) => {
            e.preventDefault()
            if (result) next()
            else if (text.trim()) check()
          }}
        >
          <div className={`prompt c-${card.color}`}>
            {card.art && <div className="window"><CardArt art={card.art} /></div>}
            <b>{card.tr}</b>
            {gap?.includes('_____') && <p lang="en">{gap}</p>}
          </div>
          <label htmlFor="answer">İngilizcesini yaz</label>
          <input
            id="answer" ref={input} className={result ?? ''} value={text} readOnly={result !== null} lang="en"
            autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false}
            placeholder={card.en.split('').map((c, i) => (/[ ’-]/.test(c) ? c : i < hints ? c.toLowerCase() : '_')).join(card.en.length > 14 ? '' : ' ')}
            onChange={(e) => setText(e.target.value)}
          />
          <p className="verdict" role="status">
            {result === 'yes' && 'Doğru!'}
            {result === 'no' && <>Doğrusu: <b lang="en">{card.en.toLowerCase()}</b></>}
          </p>
          <div className="actions two">
            <button type="button" className="secondary" disabled={result !== null || hints >= card.en.length - 1} onClick={() => { setText(''); setHints((h) => h + 1); input.current?.focus() }}>Harf ver</button>
            <button className="primary" disabled={!result && !text.trim()}>{result ? 'Devam' : 'Kontrol et'}</button>
          </div>
        </form>
      ) : (
        <section className="task-body done">
          <strong>{right}/{list.length}</strong>
          <h2>{left ? 'Tur bitti' : 'Hepsini yazdın!'}</h2>
          <p>{left ? `${title ? 'Bu bölümde' : 'Bu temada'} yazman gereken ${left} kelime kaldı.` : `${title ? 'Bu bölümün' : 'Temanın'} bütün kelimelerini yazdın.`}</p>
          <div className="actions">
            {!left && after && <a className="primary" href={after.href}>{after.label}</a>}
            <button className={!left && after ? 'secondary' : 'primary'} onClick={() => { setList(choose()); setIndex(0); setRight(0) }}>Yeni tur</button>
            <a className="secondary" href={back}>{title ? 'Bölümlere dön' : 'Temaya dön'}</a>
          </div>
        </section>
      )}
    </main>
  )
}

import { useEffect } from 'react'
import { iconUrl } from '../art'
import { categories } from '../data/cards'
import { featured, loadArt } from '../prepare'
import type { Direction, OpenDeck } from '../storage'
import { CardArt } from './CardArt'
import { ForwardIcon, SwapIcon } from './icons'

interface Props {
  known: Set<string>
  decks: OpenDeck[]
  direction: Direction
  onDirection: (direction: Direction) => void
}

const total = categories.reduce((sum, c) => sum + c.cards.length, 0)

export function Home({ known, decks, direction, onDirection }: Props) {
  const [from, to] = direction === 'en-tr' ? ['İngilizce', 'Türkçe'] : ['Türkçe', 'İngilizce']
  const [fromCode, toCode] = direction === 'en-tr' ? ['EN', 'TR'] : ['TR', 'EN']
  const { open, category, front, index, left } = featured(decks, known)

  // Boş kalınca her destenin ilk kartlarını indir; desteler beklemeden açılır.
  useEffect(() => {
    const timer = setTimeout(() => {
      void loadArt(categories.flatMap((c) => {
        const deck = decks.find((d) => d.category.id === c.id)
        const at = deck?.index ?? 0
        return (deck?.cards ?? c.cards).slice(at, at + 2)
      }))
    }, 300)
    return () => clearTimeout(timer)
  }, [decks])

  return (
    <main className="page">
      <header className="page-head">
        <h1>SwipEnglish</h1>
        <button
          className="direction"
          aria-label={`Yön: ${from} - ${to}. Değiştir`}
          onClick={() => onDirection(direction === 'en-tr' ? 'tr-en' : 'en-tr')}
        >
          <span>{fromCode}</span><SwapIcon /><span>{toCode}</span>
        </button>
      </header>

      <a className="hero" href={`#/${category.id}`}>
        <span className="hero-text">
          <small>{open ? 'Kaldığın yer' : 'Buradan başla'}</small>
          <b>{category.name}</b>
          <small>{open ? `Sırada ${index + 1}. kart var` : `${left} kart`}</small>
        </span>
        <span className="pill">{open ? 'Devam et' : 'Başla'} <ForwardIcon /></span>
        <span className={`hero-art c-${front.color}`} aria-hidden="true">
          <CardArt art={front.art ?? category.icon} />
        </span>
      </a>

      <section>
        <div className="section-head">
          <h2>Konular</h2>
          <span>{total} kelimeden {categories.reduce((sum, c) => sum + c.cards.filter((card) => known.has(card.id)).length, 0)} tamam</span>
        </div>
        <ul className="tiles">
          {categories.map((c) => {
            const done = c.cards.filter((card) => known.has(card.id)).length
            return (
              <li key={c.id}>
                <a className={`tile c-${c.color}`} href={`#/${c.id}`}>
                  <b>{c.name}</b>
                  <small>{done === 0 ? `${c.cards.length} kart` : done === c.cards.length ? 'Hepsi tamam' : `${done}/${c.cards.length} kart`}</small>
                  <img src={iconUrl(c.icon)} alt="" />
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <footer className="credits">
        Çizimler: <a href="https://github.com/microsoft/fluentui-emoji">Fluent Emoji</a> (MIT),{' '}
        <a href="https://github.com/HatScripts/circle-flags">circle-flags</a> (MIT)
      </footer>
    </main>
  )
}

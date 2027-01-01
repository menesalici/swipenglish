import { useEffect } from 'react'
import { iconUrl } from '../art'
import { categories } from '../data/cards'
import { featured, loadArt } from '../prepare'
import type { Direction, OpenDeck } from '../storage'
import { Fan } from './Fan'
import { ForwardIcon, SwapIcon } from './icons'

interface Props {
  known: Set<string>
  decks: OpenDeck[]
  direction: Direction
  onDirection: (direction: Direction) => void
}

const allCards = categories.flatMap((c) => c.cards)

export function Home({ known, decks, direction, onDirection }: Props) {
  const [from, to] = direction === 'en-tr' ? ['İngilizce', 'Türkçe'] : ['Türkçe', 'İngilizce']
  const [fromCode, toCode] = direction === 'en-tr' ? ['EN', 'TR'] : ['TR', 'EN']

  const { open, category, side, front, left } = featured(decks, known)

  // Boş kalınca her destenin ilk kartlarını indir; desteler beklemeden açılır.
  useEffect(() => {
    const timer = setTimeout(() => {
      void loadArt(categories.flatMap((c) => {
        const deck = decks.find((d) => d.category.id === c.id)
        const index = deck?.index ?? 0
        return (deck?.cards ?? c.cards).slice(index, index + 2)
      }))
    }, 300)
    return () => clearTimeout(timer)
  }, [decks])

  return (
    <main className="home">
      <header className="home-head">
        <h1>SwipEnglish</h1>
        <button
          className="direction"
          aria-label={`Yön: ${from} - ${to}. Değiştir`}
          onClick={() => onDirection(direction === 'en-tr' ? 'tr-en' : 'en-tr')}
        >
          <span>{fromCode}</span><SwapIcon /><span>{toCode}</span>
        </button>
      </header>

      <section className="table">
        <Fan side={side} front={front} direction={direction} />
        <div className="table-action">
          <a className="primary" href={`#/${category.id}`}>
            {category.name} {open ? 'destesine dön' : 'destesiyle başla'}<ForwardIcon />
          </a>
          <p>{open ? `Destede ${left} kart kaldı` : `Destede ${left} kart var`}</p>
        </div>
      </section>

      <section>
        <div className="decks-head">
          <h2>Desteler</h2>
          <span>{allCards.filter((card) => known.has(card.id)).length}/{allCards.length} kelime</span>
        </div>
        <ul className="decks">
          {categories.map((c) => {
            const total = c.cards.length
            const done = c.cards.filter((card) => known.has(card.id)).length
            return (
              <li key={c.id}>
                <a className={`mini${done === total ? ' done' : ''}`} href={`#/${c.id}`}>
                  <img src={iconUrl(c.icon)} alt="" />
                  <span className="mini-name">{c.name}</span>
                  <span className="mini-count">
                    {done === 0 ? `${total} kart` : done === total ? 'Tamam' : `${done}/${total}`}
                  </span>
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

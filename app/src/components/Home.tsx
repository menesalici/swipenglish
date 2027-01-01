import { artFile, categories } from '../data/cards'
import type { Direction } from '../storage'
import { SwapIcon } from './icons'

interface Props {
  known: Set<string>
  direction: Direction
  onDirection: (direction: Direction) => void
}

export function Home({ known, direction, onDirection }: Props) {
  const [from, to] = direction === 'en-tr' ? ['İngilizce', 'Türkçe'] : ['Türkçe', 'İngilizce']
  return (
    <main className="home">
      <header className="home-head">
        <h1>SwipEnglish</h1>
        <button
          className="direction"
          aria-label={`Yön: ${from} - ${to}. Değiştir`}
          onClick={() => onDirection(direction === 'en-tr' ? 'tr-en' : 'en-tr')}
        >
          <span>{from}</span><SwapIcon /><span>{to}</span>
        </button>
      </header>

      <ul className="categories">
        {categories.map((category) => {
          const total = category.cards.length
          const done = category.cards.filter((card) => known.has(card.id)).length
          return (
            <li key={category.id}>
              <a className={`category c-${category.color}`} href={`#/${category.id}`}>
                <img src={`/art/${artFile(category.icon)}`} alt="" />
                <span className="category-name">{category.name}</span>
                <span className="category-count">
                  {done === 0 ? `${total} kart` : `${done}/${total} biliyorsun`}
                </span>
                <span className="bar" aria-hidden="true"><i style={{ width: `${(done / total) * 100}%` }} /></span>
              </a>
            </li>
          )
        })}
      </ul>

      <footer className="credits">
        Çizimler: <a href="https://github.com/microsoft/fluentui-emoji">Fluent Emoji</a> (MIT),{' '}
        <a href="https://github.com/HatScripts/circle-flags">circle-flags</a> (MIT)
      </footer>
    </main>
  )
}

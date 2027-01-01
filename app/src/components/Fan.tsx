import type { Card } from '../data/cards'
import type { Direction } from '../storage'
import { CardArt } from './CardArt'

/** Masaya açılmış üç kart: süs olduğu için ekran okuyucudan gizli. */
export function Fan({ side, front, direction }: { side: Card; front: Card; direction: Direction }) {
  return (
    <div className="fan" aria-hidden="true">
      <div className={`fan-card left c-${side.color}`}><div className="window"><CardArt art={side.art} /></div></div>
      <div className="fan-card right card-back" />
      <div className={`fan-card front c-${front.color}`}>
        <div className="window"><CardArt art={front.art} /></div>
        <b>{direction === 'en-tr' ? front.en : front.tr}</b>
      </div>
    </div>
  )
}

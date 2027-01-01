import type { CSSProperties } from 'react'
import { iconUrl } from '../art'
import type { Card } from '../data/cards'
import { speak } from '../speak'
import type { Direction } from '../storage'
import { CardArt } from './CardArt'
import { SpeakerIcon } from './icons'

interface Props {
  card: Card
  /** Kartın destedeki sırası ve kategori çizimi, oyun kartı gibi köşede durur. */
  position: number
  icon: string
  direction: Direction
  flipped: boolean
}

function Face({ card, position, icon, lang, side, hidden }: Omit<Props, 'direction' | 'flipped'> & { lang: 'en' | 'tr'; side: 'front' | 'back'; hidden: boolean }) {
  const word = lang === 'en' ? card.en : card.tr
  const longest = Math.max(...word.split(' ').map((part) => part.length))
  // Sayı kartında köşedeki sıra numarası sayıyla karışmasın.
  const corner = typeof card.art === 'object' && 'number' in card.art ? card.art.number : position
  return (
    <div className={`face ${side}`} aria-hidden={hidden} inert={hidden}>
      <span className="corner" aria-hidden="true">
        {corner}
        <img src={iconUrl(icon)} alt="" decoding="sync" draggable={false} />
      </span>
      {/* Ön yüz Türkçeyse ses cevabı söylerdi; düğme kart dönünce çıkar. */}
      {(side === 'back' || lang === 'en') && (
        <button
          className="speak"
          aria-label={`${card.en} kelimesini dinle`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => speak(card)}
        >
          <SpeakerIcon />
        </button>
      )}
      <div className="window"><CardArt art={card.art} /></div>
      <span className={word.includes(' ') ? 'word two-lines' : 'word'} lang={lang} style={{ '--len': longest } as CSSProperties}>{word}</span>
      <span className="tap-hint" aria-hidden="true">Çevirmek için karta dokun</span>
    </div>
  )
}

/** Tek veri satırından iki yüzlü kart oluşturur. */
export function FlashCard({ card, position, icon, direction, flipped }: Props) {
  const [front, back] = direction === 'en-tr' ? (['en', 'tr'] as const) : (['tr', 'en'] as const)
  return (
    <div className={`card c-${card.color}${flipped ? ' flipped' : ''}`}>
      <Face card={card} position={position} icon={icon} lang={front} side="front" hidden={flipped} />
      <Face card={card} position={position} icon={icon} lang={back} side="back" hidden={!flipped} />
    </div>
  )
}

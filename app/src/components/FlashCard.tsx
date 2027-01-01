import type { CSSProperties } from 'react'
import type { Card } from '../data/cards'
import { speak } from '../speak'
import type { Direction } from '../storage'
import { CardArt } from './CardArt'
import { SpeakerIcon } from './icons'

function Face({ card, lang, side, hidden }: { card: Card; lang: 'en' | 'tr'; side: 'front' | 'back'; hidden: boolean }) {
  const word = lang === 'en' ? card.en : card.tr
  const longest = Math.max(...word.split(' ').map((part) => part.length))
  return (
    <div className={`face ${side}`} aria-hidden={hidden} inert={hidden}>
      <div className="window"><CardArt art={card.art} /></div>
      <div className="label">
        <span className={word.includes(' ') ? 'word two-lines' : 'word'} lang={lang} style={{ '--len': longest } as CSSProperties}>{word}</span>
        {lang === 'en' && (
          <button
            className="speak"
            aria-label={`${card.en} kelimesini dinle`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              speak(card)
            }}
          >
            <SpeakerIcon />
          </button>
        )}
      </div>
    </div>
  )
}

/** Tek veri satırından iki yüzlü kart oluşturur. */
export function FlashCard({ card, direction, flipped }: { card: Card; direction: Direction; flipped: boolean }) {
  const [front, back] = direction === 'en-tr' ? (['en', 'tr'] as const) : (['tr', 'en'] as const)
  return (
    <div className={`card c-${card.color}${flipped ? ' flipped' : ''}`}>
      <Face card={card} lang={front} side="front" hidden={flipped} />
      <Face card={card} lang={back} side="back" hidden={!flipped} />
    </div>
  )
}

import { useState, type CSSProperties } from 'react'
import type { Card } from '../data/cards'
import { speak, speakExample } from '../speak'
import type { Direction } from '../storage'
import { CardArt } from './CardArt'
import { SpeakerIcon } from './icons'

interface FaceProps {
  card: Card
  lang: 'en' | 'tr'
  side: 'front' | 'back'
  hidden: boolean
  slot: number
  onSlot: (slot: number) => void
}

const stop = { onPointerDown: (e: { stopPropagation: () => void }) => e.stopPropagation() }
const isLetter = (c: string | undefined) => c !== undefined && /\p{L}/u.test(c)

/** Örnek cümlede kartın kelimesini kalın yazar. */
function Example({ card }: { card: Card }) {
  const text = card.ex![0]
  const at = text.toLowerCase().indexOf(card.en.toLowerCase())
  if (at < 0 || isLetter(text[at - 1])) return text
  return <>{text.slice(0, at)}<b>{text.slice(at, at + card.en.length)}</b>{text.slice(at + card.en.length)}</>
}

function Face({ card, lang, side, hidden, slot, onSlot }: FaceProps) {
  const word = lang === 'en' ? card.en : card.tr
  const longest = Math.max(...word.split(' ').map((part) => part.length))
  const current = card.slots?.[slot]
  const art = current?.art ?? card.art
  return (
    <div className={`face ${side}${current ? ' phrase' : art ? '' : ' plain'}`} aria-hidden={hidden} inert={hidden}>
      {/* Ön yüz Türkçeyse ses cevabı söylerdi; düğme kart dönünce çıkar. */}
      {(side === 'back' || lang === 'en') && (
        <button className="speak" aria-label={`${card.en} dinle`} {...stop} onClick={() => speak(card, slot)}><SpeakerIcon /></button>
      )}
      {art && <div className="window"><CardArt art={art} /></div>}
      {current ? (
        <>
          <p className="sentence" lang={lang}>
            {current[lang].split(/[[\]]/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
          </p>
          <div className="choices" role="group" aria-label="Cümlenin parçasını değiştir">
            {card.slots!.map((option, i) => (
              <button key={option.en} lang={lang} aria-pressed={i === slot} {...stop} onClick={() => onSlot(i)}>{/\[(.+?)\]/.exec(option[lang])![1]}</button>
            ))}
          </div>
        </>
      ) : (
        <span className={word.includes(' ') ? 'word two-lines' : 'word'} lang={lang} style={{ '--len': longest } as CSSProperties}>{word}</span>
      )}
      {/* Çizimi olmayan kelime ortada, cümlesiyle birlikte durur. */}
      {side === 'front' && !art && <p className="text-art" lang={lang}>{lang === 'en' ? <Example card={card} /> : card.ex![1]}</p>}
      {side === 'back' && card.ex && (
        <button className="example" {...stop} onClick={() => speakExample(card)} aria-label={`Cümleyi dinle: ${card.ex[0]}`}>
          <SpeakerIcon /><span><span lang="en"><Example card={card} /></span><small>{card.ex[1]}</small></span>
        </button>
      )}
      {side === 'front' && <span className="tap-hint" aria-hidden="true">Çevirmek için karta dokun</span>}
    </div>
  )
}

/** Tek veri satırından iki yüzlü kart oluşturur. */
export function FlashCard({ card, direction, flipped }: { card: Card; direction: Direction; flipped: boolean }) {
  const [slot, setSlot] = useState(0)
  const [front, back] = direction === 'en-tr' ? (['en', 'tr'] as const) : (['tr', 'en'] as const)
  return (
    <div className={`card c-${card.color}${flipped ? ' flipped' : ''}`}>
      <Face card={card} lang={front} side="front" hidden={flipped} slot={slot} onSlot={setSlot} />
      <Face card={card} lang={back} side="back" hidden={!flipped} slot={slot} onSlot={setSlot} />
    </div>
  )
}

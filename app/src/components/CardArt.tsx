import { artUrl } from '../art'
import type { Art } from '../data/cards'

function Picture({ name, className }: { name: string; className?: string }) {
  return <img className={className} src={artUrl(name)} alt="" decoding="sync" draggable={false} />
}

/** Kartın çizim alanı. Yazı içermez; yazıyı kartın kendisi koyar. */
export function CardArt({ art }: { art: Art }) {
  if (typeof art === 'string') return <Picture className="art" name={art} />

  if ('number' in art) {
    return (
      <div className="art art-number">
        <b>{art.number}</b>
        <span className="dots">
          {Array.from({ length: art.number }, (_, i) => <i key={i} />)}
        </span>
      </div>
    )
  }

  if ('month' in art) {
    return (
      <div className="art art-month">
        <div className="leaf"><b>{art.month}</b></div>
        <Picture name={art.icon} />
      </div>
    )
  }

  if ('week' in art) {
    return (
      <div className="art art-month">
        <div className="leaf week">
          {Array.from({ length: 7 }, (_, i) => <i key={i} className={art.week.includes(i + 1) ? 'on' : ''} />)}
        </div>
        <Picture name={art.icon} />
      </div>
    )
  }

  if ('badge' in art) {
    return (
      <div className="art art-layered">
        <Picture name={art.base} />
        <Picture className="badge" name={art.badge} />
      </div>
    )
  }

  return (
    <div className="art art-layered">
      <Picture name={art.base} />
      <span className="spot" style={{ left: `${art.x}%`, top: `${art.y}%`, width: `${art.size ?? 20}%` }} />
    </div>
  )
}

import { useMemo, useState } from 'react'
import type { GrammarTopic } from '../data/school'
import { BackIcon } from './icons'

/** "Penguins *can* swim." içindeki yıldızlı parçayı vurgular. */
const Marked = ({ text }: { text: string }) => text.split('*').map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))

/** Her açılışta aynı ama doğru sırada olmayan dizilim. */
const shuffle = (words: string[]) => words
  .map((word, id) => ({ word, id, key: (id * 7 + word.length * 5) % 11 }))
  .sort((a, b) => a.key - b.key || b.id - a.id)

function Order({ sentence, extra, onDone }: { sentence: string; extra: string; onDone: () => void }) {
  const end = sentence.at(-1)!
  const words = sentence.slice(0, -1).split(' ')
  const tiles = useMemo(() => shuffle([...words, extra]), [sentence, extra])
  const [chosen, setChosen] = useState<number[]>([])
  const [result, setResult] = useState<'yes' | 'no' | null>(null)
  const line = chosen.map((id) => tiles.find((t) => t.id === id)!.word).join(' ')
  const check = () => setResult(line === words.join(' ') ? 'yes' : 'no')
  return (
    <>
      <p className="ask">Cümleyi kur. Bir kelime fazla.</p>
      <div className={`line ${result ?? ''}`} lang="en">
        {chosen.map((id) => (
          <button key={id} disabled={result === 'yes'} onClick={() => { setResult(null); setChosen((c) => c.filter((x) => x !== id)) }}>
            {tiles.find((t) => t.id === id)!.word}
          </button>
        ))}
        <span>{end}</span>
      </div>
      <div className="tray" lang="en">
        {tiles.map((t) => (
          <button key={t.id} disabled={chosen.includes(t.id) || result === 'yes'} onClick={() => { setResult(null); setChosen((c) => [...c, t.id]) }}>{t.word}</button>
        ))}
      </div>
      <p className="verdict" role="status">{result === 'yes' ? 'Doğru!' : result === 'no' ? 'Tam değil. Bir kelimeye dokunup geri al.' : ''}</p>
      <div className="actions">
        {result === 'yes'
          ? <button className="primary" onClick={onDone}>Devam</button>
          : <button className="primary" disabled={chosen.length < words.length} onClick={check}>Kontrol et</button>}
      </div>
    </>
  )
}

export function Grammar({ topics, back, next: after }: { topics: GrammarTopic[]; back: string; next: 'okuma' | 'yazili' }) {
  // Her konu: önce örnekler, sonra sıralama cümleleri.
  const screens = topics.flatMap((topic) => [{ topic, order: undefined }, ...topic.order.map((order) => ({ topic, order }))])
  const [at, setAt] = useState(0)
  const screen = screens[at]
  const next = () => setAt((i) => i + 1)
  return (
    <main className="task">
      <header className="task-head">
        <a className="icon-button" href={back} aria-label="Temaya dön"><BackIcon /></a>
        <h1>{screen ? screen.topic.name : 'Gramer'}</h1>
        <span>{Math.min(at + 1, screens.length)}/{screens.length}</span>
        <div className="bar" aria-hidden="true"><i style={{ width: `${(at / screens.length) * 100}%` }} /></div>
      </header>
      {!screen ? (
        <section className="task-body done">
          <h2>Gramer bitti</h2>
          <p>Aynı yapılar {after === 'okuma' ? 'okuma metninde ve ' : ''}yazılı provasında da karşına çıkacak.</p>
          <div className="actions">
            <a className="primary" href={`${back}/${after}`}>{after === 'okuma' ? 'Okumaya geç' : 'Yazılı provasına geç'}</a>
            <a className="secondary" href={back}>Temaya dön</a>
          </div>
        </section>
      ) : screen.order ? (
        <section className="task-body" key={at}><Order sentence={screen.order[0]} extra={screen.order[1]} onDone={next} /></section>
      ) : (
        <section className="task-body" key={at}>
          <div className="examples c-green">
            {screen.topic.examples.map(([en, tr]) => <p key={en}><b lang="en"><Marked text={en} /></b><small>{tr}</small></p>)}
          </div>
          <p className="rule">{screen.topic.rule}</p>
          <div className="actions"><button className="primary" onClick={next}>Anladım, deneyeyim</button></div>
        </section>
      )}
    </main>
  )
}

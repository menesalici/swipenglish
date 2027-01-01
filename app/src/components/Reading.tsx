import { useEffect, useRef, useState } from 'react'
import type { Reading as ReadingData } from '../data/school'
import { BackIcon } from './icons'

/** Büyük harf, noktalama ve kesme işaretinin türü cümleyi yanlış yapmaz. */
const clean = (text: string) => text.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?]/g, '').replace(/\s+/g, ' ').trim()

/** Metin; cevabın geçtiği cümle verilirse onu boyar ve kutunun içinde görünür yere getirir. */
function Text({ reading, proof, small }: { reading: ReadingData; proof?: string; small?: boolean }) {
  const box = useRef<HTMLElement>(null)
  useEffect(() => {
    const mark = box.current?.querySelector('mark')
    if (mark) box.current!.scrollTop = mark.offsetTop - 24
  }, [proof, small])
  return (
    <article className={`reading c-green${small ? ' small' : ''}`} lang="en" ref={box} tabIndex={small ? 0 : undefined} aria-label={small ? reading.title : undefined}>
      <h2>{reading.title}</h2>
      {reading.text.map((paragraph) => {
        const at = proof ? paragraph.indexOf(proof) : -1
        return (
          <p key={paragraph}>
            {at < 0 ? paragraph : <>{paragraph.slice(0, at)}<mark>{proof}</mark>{paragraph.slice(at + proof!.length)}</>}
          </p>
        )
      })}
    </article>
  )
}

/** Önce metin, sonra cümleler: doğru mu yanlış mı seçilir, yanlış olanın doğrusu yazılır. */
export function Reading({ reading, back }: { reading: ReadingData; back: string }) {
  const { items } = reading
  const wrongs = items.filter((item) => item.fix).length
  /** -1: metnin ilk okunuşu. */
  const [at, setAt] = useState(-1)
  const [picked, setPicked] = useState<boolean | null>(null)
  const [text, setText] = useState('')
  const [result, setResult] = useState<'same' | 'info' | 'no' | null>(null)
  const [found, setFound] = useState(0)
  const [fixed, setFixed] = useState(0)
  const item = items[at]
  const fix = item?.fix
  const done = picked !== null && (!fix || result !== null)

  useEffect(() => { window.scrollTo(0, 0) }, [at])

  const go = (to: number) => {
    setAt(to)
    setPicked(null)
    setText('')
    setResult(null)
  }
  const pick = (value: boolean) => {
    setPicked(value)
    if (value === !fix) setFound((n) => n + 1)
  }
  const check = () => {
    const next = clean(text) === clean(fix!.sample) ? 'same' : fix!.needs.test(text) ? 'info' : 'no'
    setResult(next)
    if (next !== 'no') setFixed((n) => n + 1)
  }

  return (
    <main className="task">
      <header className="task-head">
        <a className="icon-button" href={back} aria-label="Temaya dön"><BackIcon /></a>
        <h1>Okuma</h1>
        <span>{at >= 0 && `${Math.min(at + 1, items.length)}/${items.length}`}</span>
        <div className="bar" aria-hidden="true"><i style={{ width: `${(Math.max(at, 0) / items.length) * 100}%` }} /></div>
      </header>
      {at < 0 ? (
        <section className="task-body">
          <p className="ask">Önce metni oku. Sorularda da önünde olacak.</p>
          <Text reading={reading} />
          <div className="actions"><button className="primary" onClick={() => go(0)}>Okudum, sorulara geç</button></div>
        </section>
      ) : item ? (
        <form className={`task-body${picked === null ? '' : ' picked'}`} key={at} onSubmit={(e) => { e.preventDefault(); if (text.trim() && !result) check() }}>
          <Text reading={reading} proof={done || (picked === true && fix) ? item.proof : undefined} small />
          <p className="claim" lang="en">{item.say}</p>
          {picked === null ? (
            <div className="actions pair">
              <button type="button" className="secondary" onClick={() => pick(true)}>Doğru</button>
              <button type="button" className="secondary" onClick={() => pick(false)}>Yanlış</button>
            </div>
          ) : (
            <>
              <p className="verdict" role="status">
                {picked === !fix ? 'Bildin, ' : 'Olmadı, '}{fix ? 'bu cümle yanlış.' : 'bu cümle doğru.'}
              </p>
              {fix && (
                <>
                  {!result && <label htmlFor="fix">Doğrusunu yaz</label>}
                  <textarea
                    id="fix" rows={2} aria-label="Cümlenin doğrusu" lang="en" value={text} readOnly={result !== null}
                    autoCapitalize="sentences" autoCorrect="off" spellCheck={false} placeholder="Cümlenin tamamını yaz"
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.form!.requestSubmit() } }}
                  />
                </>
              )}
              {fix && result && (
                <div className="review" role="status">
                  <p>
                    <small>{result === 'same' ? 'Doğru!' : result === 'info' ? 'Doğru bilgiyi buldun. Cümleni örnekle karşılaştır:' : 'Doğrusu:'}</small>
                    <b lang="en">{fix.sample}</b>
                  </p>
                </div>
              )}
              {done ? (
                <div className="actions">
                  <button type="button" className="primary" onClick={() => go(at + 1)}>{at + 1 < items.length ? 'Sıradaki cümle' : 'Sonucu gör'}</button>
                </div>
              ) : (
                <div className="actions two">
                  <button type="button" className="secondary" onClick={() => setResult('no')}>Göster</button>
                  <button className="primary" disabled={!text.trim()}>Kontrol et</button>
                </div>
              )}
            </>
          )}
        </form>
      ) : (
        <section className="task-body done">
          <strong>{found}/{items.length}</strong>
          <h2>{found === items.length ? 'Hepsini bildin!' : 'Okuma bitti'}</h2>
          <p>{wrongs} yanlış cümleden {fixed} tanesini düzelttin.</p>
          <div className="actions">
            <a className="primary" href={`${back}/yazili`}>Yazılı provasına geç</a>
            <button className="secondary" onClick={() => { setFound(0); setFixed(0); go(-1) }}>Baştan oku</button>
          </div>
        </section>
      )}
    </main>
  )
}

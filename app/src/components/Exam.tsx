import { useEffect, useRef, useState } from 'react'
import type { Question, Theme } from '../data/school'
import { BackIcon } from './icons'

type ExamData = NonNullable<Theme['content']>['exam']
interface Answer { text: string; score: number | null; ticks: number[] }

/** Açık uçlu sorular: önce yazılır, sonra örnek cevapla karşılaştırılıp puanlanır. */
export function Exam({ exam, back }: { exam: ExamData; back: string }) {
  const { questions } = exam
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>(() => questions.map(() => ({ text: '', score: null, ticks: [] })))
  const body = useRef<HTMLElement>(null)
  const question = questions[at]
  const answer = answers[at]
  const update = (change: Partial<Answer>) => setAnswers((list) => list.map((a, i) => (i === at ? { ...a, ...change } : a)))

  useEffect(() => { window.scrollTo(0, 0) }, [at])

  const check = (q: Question) => {
    if (q.checklist) return update({ score: 0 })
    const found = q.needs!.filter((need) => need.test(answer!.text)).length
    update({ score: Math.round((q.points * found) / q.needs!.length) })
  }
  const tick = (q: Question, i: number) => {
    const ticks = answer!.ticks.includes(i) ? answer!.ticks.filter((t) => t !== i) : [...answer!.ticks, i]
    update({ ticks, score: Math.round((q.points * ticks.length) / q.checklist!.length) })
  }
  const total = answers.reduce((sum, a) => sum + (a.score ?? 0), 0)
  const skills = [...new Set(questions.map((q) => q.skill))]

  return (
    <main className="task">
      <header className="task-head">
        <a className="icon-button" href={back} aria-label="Temaya dön"><BackIcon /></a>
        <h1>Yazılı provası</h1>
        <span>{Math.min(at + 1, questions.length)}/{questions.length}</span>
        <div className="bar" aria-hidden="true"><i style={{ width: `${(at / questions.length) * 100}%` }} /></div>
      </header>
      {question && answer ? (
        <section className="task-body" ref={body}>
          {question.skill === 'Okuma' && (
            <article className="reading c-green" lang="en"><h2>{exam.title}</h2>{exam.text.map((p) => <p key={p}>{p}</p>)}</article>
          )}
          <div className="question">
            <span className="tag">{question.skill}, {question.points} puan</span>
            <label htmlFor="exam-answer" lang="en">{question.ask}</label>
            {question.table && (
              <table lang="en"><tbody>{question.table.map((row, r) => <tr key={r}>{row.map((cell) => (r ? <td key={cell}>{cell}</td> : <th key={cell}>{cell}</th>))}</tr>)}</tbody></table>
            )}
            <textarea
              id="exam-answer" key={at} rows={question.long ? 5 : 2} lang="en" value={answer.text} readOnly={answer.score !== null}
              autoCapitalize="sentences" autoCorrect="off" spellCheck={false} placeholder="Cevabını yaz"
              onChange={(e) => update({ text: e.target.value })}
            />
          </div>
          {answer.score !== null && (
            <div className="review" role="status">
              <p><small>Örnek cevap</small><b lang="en">{question.sample}</b></p>
              {question.checklist ? (
                <fieldset>
                  <legend>Kendi yazını kontrol et</legend>
                  {question.checklist.map((item, i) => (
                    <label key={item}><input type="checkbox" checked={answer.ticks.includes(i)} onChange={() => tick(question, i)} />{item}</label>
                  ))}
                </fieldset>
              ) : (
                <fieldset className="points">
                  <legend>{answer.score === question.points ? 'Aranan bilgi cevabında var.' : 'Aranan bilgiyi bulamadım, karşılaştır.'} Puanın:</legend>
                  {[0, Math.round(question.points / 2), question.points].map((p) => (
                    <button key={p} aria-pressed={answer.score === p} onClick={() => update({ score: p })}>{p}</button>
                  ))}
                </fieldset>
              )}
            </div>
          )}
          <div className="actions">
            {answer.score === null
              ? <button className="primary" disabled={!answer.text.trim()} onClick={() => check(question)}>Cevabımı kontrol et</button>
              : <button className="primary" onClick={() => setAt((i) => i + 1)}>{at + 1 < questions.length ? 'Sıradaki soru' : 'Sonucu gör'}</button>}
          </div>
          {at === 0 && answer.score === null && <p className="note">Bu soruları biz yazdık; MEB’in sınav sorusu değildir.</p>}
        </section>
      ) : (
        <section className="task-body done">
          <strong>{total}</strong>
          <h2>100 üzerinden {total} puan</h2>
          <ul className="scores">
            {skills.map((skill) => {
              const mine = questions.map((q, i) => ({ q, score: answers[i]!.score ?? 0 })).filter(({ q }) => q.skill === skill)
              const score = mine.reduce((sum, m) => sum + m.score, 0)
              const max = mine.reduce((sum, m) => sum + m.q.points, 0)
              return <li key={skill}><b>{skill}</b><div className="bar"><i style={{ width: `${(score / max) * 100}%` }} /></div><span>{score}/{max}</span></li>
            })}
          </ul>
          <div className="actions">
            <a className="primary" href={back}>Temaya dön</a>
            <button className="secondary" onClick={() => { setAnswers(questions.map(() => ({ text: '', score: null, ticks: [] }))); setAt(0) }}>Baştan çöz</button>
          </div>
        </section>
      )}
    </main>
  )
}

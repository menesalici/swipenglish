import { useState } from 'react'
import { iconUrl } from '../art'
import { grades, themes } from '../data/school'
import type { Goal as GoalValue } from '../storage'
import { BackIcon } from './icons'

const ready = grades.filter((grade) => themes.some((t) => t.grade === grade && t.content))

/** İlk açılışta ve sağ üstteki düğmeden: ana ekran bu cevaba göre kurulur. */
export function Goal({ goal, onGoal }: { goal: GoalValue | null; onGoal: (goal: GoalValue) => void }) {
  const [school, setSchool] = useState(typeof goal === 'number')
  return (
    <main className="page goal">
      {goal !== null && (
        <header className="sub-head"><a className="icon-button" href="#/" aria-label="Geri dön"><BackIcon /></a></header>
      )}
      <h1>Ne için öğreniyorsun?</h1>
      <p className="lead">Ana ekranını buna göre hazırlayalım. İstediğin zaman değiştirebilirsin.</p>
      <div className="goals">
        <button className="c-orange" aria-pressed={school} onClick={() => setSchool(true)}>
          <img src={iconUrl('school')} alt="" />
          <span><b>Okul için</b><small>Sınıfının kelimeleri, yazma, gramer ve yazılı provası</small></span>
        </button>
        <button className="c-purple" aria-pressed={!school && goal === 'me'} onClick={() => onGoal('me')}>
          <img src={iconUrl('waving-hand')} alt="" />
          <span><b>Kendim için</b><small>Günlük konular ve konuşma kalıpları</small></span>
        </button>
      </div>
      {school && (
        <section>
          <h2>Kaçıncı sınıfsın?</h2>
          <div className="grade-grid">
            {grades.map((grade) => (
              <button key={grade} aria-pressed={grade === goal} onClick={() => onGoal(grade)}>
                <b>{grade}</b>{!ready.includes(grade) && <small>yakında</small>}
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

/** Sayfa başlığının yanında seçimi gösterir ve değiştirme ekranını açar. */
export const GoalLink = ({ goal }: { goal: GoalValue | null }) => (
  <a className="goal-link" href="#/hedef" aria-label="Ne için öğrendiğini değiştir">{typeof goal === 'number' ? `${goal}. sınıf` : 'Kendim için'}</a>
)

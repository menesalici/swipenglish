import type { ReactNode } from 'react'
import { iconUrl } from '../art'
import { situations } from '../data/phrases'
import { grades, themeColor, THEME_ICONS, themes, type Theme } from '../data/school'
import type { Goal } from '../storage'
import { GoalLink } from './Goal'
import { BackIcon, BookIcon, CardsIcon, ChatIcon, ForwardIcon, PenIcon, PuzzleIcon, SheetIcon } from './icons'

const count = (cards: { id: string }[], set: Set<string>) => cards.filter((card) => set.has(card.id)).length

export function Phrases({ known }: { known: Set<string> }) {
  return (
    <main className="page">
      <header className="page-head"><h1>Kalıplar</h1></header>
      <p className="lead">Cümlenin iskeleti aynı kalır, içindeki parçayı sen değiştirirsin.</p>
      <ul className="rows">
        {situations.map((s) => (
          <li key={s.id}>
            <a className={`row c-${s.color}`} href={`#/${s.id}`}>
              <img src={iconUrl(s.icon)} alt="" />
              <span><b>{s.name}</b><small lang="en">{s.cards[0]!.en}</small></span>
              <em>{count(s.cards, known)}/{s.cards.length}</em>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

export function School({ grade, goal, known }: { grade: number; goal: Goal | null; known: Set<string> }) {
  const list = themes.filter((t) => t.grade === grade)
  return (
    <main className="page">
      <header className="page-head"><h1>Okul</h1><GoalLink goal={goal} /></header>
      <nav className="grades" aria-label="Sınıf seç">
        {grades.map((g) => <a key={g} href={`#/okul/${g}`} aria-current={g === grade ? 'page' : undefined}>{g}<span className="sr-only">. sınıf</span></a>)}
      </nav>
      <section>
        <div className="section-head">
          <h2>{grade}. sınıf temaları</h2>
          <span>{list.reduce((sum, t) => sum + t.wordCount, 0)} kelime</span>
        </div>
        {!list.some((t) => t.content) && (
          <p className="lead">{grade}. sınıf henüz hazır değil. Bu arada <a href="#/konular">Konular</a> ve <a href="#/kaliplar">Kalıplar</a> ile çalışabilirsin.</p>
        )}
        <ul className="rows">
          {list.map((t) => {
            const inside = (
              <>
                <img src={iconUrl(THEME_ICONS[t.no]!)} alt="" />
                <span><b>{t.name}</b><small>{t.about || `${t.wordCount} kelime`}</small></span>
                <em>{t.content ? `${count(t.content.words.cards, known)}/${t.wordCount}` : 'Hazırlanacak'}</em>
              </>
            )
            return (
              <li key={t.no}>
                {t.content
                  ? <a className={`row c-${themeColor(t.no)}`} href={`#/okul/${t.grade}/${t.no}`}>{inside}</a>
                  : <div className="row soon">{inside}</div>}
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}

function Step({ href, icon, name, note }: { href: string; icon: ReactNode; name: string; note: string }) {
  return (
    <li><a className="step" href={href}><i>{icon}</i><span><b>{name}</b><small>{note}</small></span><ForwardIcon /></a></li>
  )
}

export function ThemePage({ theme, known, written }: { theme: Theme; known: Set<string>; written: Set<string> }) {
  const { words, groups, talk, grammar, reading, exam } = theme.content!
  const parts = groups?.reduce((sum, g) => sum + g.decks.length, 0)
  const at = `#/okul/${theme.grade}/${theme.no}`
  return (
    <main className="page">
      <header className="sub-head">
        <a className="icon-button" href={`#/okul/${theme.grade}`} aria-label="Temalara dön"><BackIcon /></a>
        <span>{theme.grade}. sınıf, {theme.no}. tema</span>
      </header>
      <div className={`theme-hero c-${themeColor(theme.no)}`}>
        <div><h1>{theme.name}</h1><p lang="en">{theme.title}</p></div>
        <img src={iconUrl(THEME_ICONS[theme.no]!)} alt="" />
      </div>
      <ol className="steps">
        <Step href={`${at}/kelimeler`} icon={<CardsIcon />} name="Kelimeler" note={`${parts ? `${parts} kısa bölüm, ` : ''}${count(words.cards, known)}/${words.cards.length} tanıyorsun`} />
        <Step href={`${at}/yaz`} icon={<PenIcon />} name="Yazarak dene" note={`${count(words.cards, written)}/${words.cards.length} yazabiliyorsun`} />
        <Step href={`${at}/kaliplar`} icon={<ChatIcon />} name="Kalıplar" note={`${talk.cards.length} cümle iskeleti`} />
        <Step href={`${at}/gramer`} icon={<PuzzleIcon />} name="Gramer" note={`${grammar.length} konu, örnekle ve deneyerek`} />
        {reading && <Step href={`${at}/okuma`} icon={<BookIcon />} name="Okuma" note="Kısa metin, doğru mu yanlış mı?" />}
        <Step href={`${at}/yazili`} icon={<SheetIcon />} name="Yazılı provası" note={`${exam.questions.length} açık uçlu soru, 100 puan`} />
      </ol>
    </main>
  )
}

/** Temanın kelimeleri: kitaptaki alt konular ve altlarında kısa desteler. */
export function WordGroups({ theme, known, written }: { theme: Theme; known: Set<string>; written: Set<string> }) {
  return (
    <main className="page">
      <header className="sub-head">
        <a className="icon-button" href={`#/okul/${theme.grade}/${theme.no}`} aria-label="Temaya dön"><BackIcon /></a>
        <h1>{theme.name}: Kelimeler</h1>
      </header>
      {theme.content!.groups!.map((group) => (
        <section key={group.name}>
          <div className="section-head">
            <h2>{group.name}</h2>
            <span>{group.decks.reduce((sum, d) => sum + d.cards.length, 0)} kelime</span>
          </div>
          <ul className="rows">
            {group.decks.map((d) => (
              <li key={d.id}>
                <a className={`row c-${d.color}`} href={`#/${d.id}`}>
                  <img src={iconUrl(d.icon)} alt="" />
                  <span>
                    <b>{d.name}</b>
                    <small>{count(d.cards, written) ? `${count(d.cards, written)} tanesini yazabiliyorsun` : `${d.cards.length} kart`}</small>
                  </span>
                  <em>{count(d.cards, known)}/{d.cards.length}</em>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}

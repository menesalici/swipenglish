import { CardsIcon, ChatIcon, SchoolIcon } from './icons'

const SCHOOL = { door: 'okul', label: 'Okul', Icon: SchoolIcon }
const TABS = [
  { door: 'konular', label: 'Konular', Icon: CardsIcon },
  { door: 'kaliplar', label: 'Kalıplar', Icon: ChatIcon },
]

/** Okul sekmesi yalnızca okul için öğrenene, en başta görünür. */
export function Tabs({ door, student }: { door: string; student: boolean }) {
  return (
    <nav className="tabs" aria-label="Bölümler">
      {(student ? [SCHOOL, ...TABS] : TABS).map(({ door: id, label, Icon }) => (
        <a key={id} href={`#/${id}`} aria-current={id === door ? 'page' : undefined}><Icon />{label}</a>
      ))}
    </nav>
  )
}

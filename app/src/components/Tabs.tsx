import { CardsIcon, ChatIcon, SchoolIcon } from './icons'

const TABS = [
  { door: '', label: 'Konular', Icon: CardsIcon },
  { door: 'kaliplar', label: 'Kalıplar', Icon: ChatIcon },
  { door: 'okul', label: 'Okul', Icon: SchoolIcon },
]

export function Tabs({ door }: { door: string }) {
  return (
    <nav className="tabs" aria-label="Bölümler">
      {TABS.map(({ door: id, label, Icon }) => (
        <a key={id} href={`#/${id}`} aria-current={id === door ? 'page' : undefined}><Icon />{label}</a>
      ))}
    </nav>
  )
}

import { categories, type Card, type Category, type Color } from './cards.ts'
import { grade5 } from './grade5.ts'
import { situations } from './phrases.ts'

/** Gramer konusu: iki örnek, tek cümlelik kural ve sıralanacak cümleler. */
export interface GrammarTopic {
  name: string
  /** Vurgulanan parça yıldız içinde: "Penguins *can* swim." */
  examples: [en: string, tr: string][]
  rule: string
  /** Doğru cümle ve araya karışan bir fazla kelime. */
  order: [sentence: string, extra: string][]
}

export interface Question {
  skill: 'Okuma' | 'Kelime' | 'Gramer' | 'Yazma'
  points: number
  ask: string
  /** Sorunun üstünde duran tablo ya da ipucu. */
  table?: string[][]
  long?: boolean
  /** Cevapta bulunması gerekenler. */
  needs?: RegExp[]
  sample: string
  /** Yazma sorusunda öğrencinin kendi işaretlediği ölçütler. */
  checklist?: string[]
}

/** Kısa metin ve hakkında cümleler: doğru mu yanlış mı, yanlışsa doğrusu ne? */
export interface Reading {
  title: string
  text: string[]
  items: {
    say: string
    /** Cevabı gösteren cümle; metindekiyle harfi harfine aynı. */
    proof: string
    /** Yalnızca yanlış cümlede: düzeltilmiş hâli ve içinde aranan bilgi. */
    fix?: { sample: string; needs: RegExp }
  }[]
}

/** Kitaptaki bir alt konu ve küçük kelime desteleri. */
export interface WordGroup {
  name: string
  decks: Category[]
}

export interface Theme {
  grade: number
  no: number
  name: string
  title: string
  /** Temada neler var: "Yemekler, restoran, tarifler" */
  about: string
  wordCount: number
  /** Hazırlanmış temalarda dolu gelir. */
  content?: {
    /** Temanın bütün kelimeleri. */
    words: Category
    /** Aynı kelimelerin küçük bölümleri; daha bölünmemiş temada yoktur. */
    groups?: WordGroup[]
    talk: Category
    grammar: GrammarTopic[]
    reading?: Reading
    exam: { title: string; text: string[]; questions: Question[] }
  }
}

/** Bir temanın yazıldığı hâli: kelimeler kart id'leri, kalıplar phrases.ts'teki durumun id'si. */
export interface ThemeSource extends Pick<NonNullable<Theme['content']>, 'grammar' | 'reading' | 'exam'> {
  title: string
  about: string
  words: string | { name: string; color: Color; parts: { id: string; name: string; icon: string; words: string }[] }[]
  talk: string
}

const pool = new Map(categories.flatMap((c) => c.cards).map((card) => [card.id, card]))
const pick = (ids: string): Card[] => ids.split(' ').map((id) => {
  const card = pool.get(id)
  if (!card) throw new Error(`Havuzda böyle bir kelime yok: ${id}`)
  return card
})

const NAMES: Record<number, string> = {
  1: 'Okul', 2: 'Sınıf', 3: 'Ben', 4: 'Aile', 5: 'Mahalle ve şehir', 6: 'Dünya ve kültür', 7: 'Doğa', 8: 'Uzay ve gelecek',
}
const SPECIAL: Record<string, string> = {
  '2/5': 'Ev ve mahalle', '3/5': 'Ev ve mahalle', '4/5': 'Ev ve mahalle', '2/6': 'Şehir ve dünya', '3/6': 'Şehir ve dünya', '4/6': 'Şehir ve dünya',
  '9/5': 'Ev', '9/6': 'Şehir', '9/7': 'Dünya ve doğa', '12/1': 'Okul ve sınıf', '12/5': 'Şehir ve sosyal hayat',
}
/** MEB programındaki temalar ve kelime sayıları: [tema, kelime]. */
const COUNTS: Record<number, [no: number, words: number][]> = {
  2: [[1, 15], [2, 30], [3, 40], [4, 19], [5, 24], [6, 30]],
  3: [[1, 41], [2, 37], [3, 49], [4, 46], [5, 25], [6, 32]],
  4: [[1, 39], [2, 44], [3, 62], [4, 76], [5, 31], [6, 44]],
  5: [[1, 52], [2, 70], [3, 94], [4, 42], [5, 84], [6, 78], [7, 57], [8, 53]],
  6: [[1, 40], [2, 44], [3, 47], [4, 63], [5, 56], [6, 71], [7, 41], [8, 56]],
  7: [[1, 26], [2, 38], [3, 45], [4, 42], [5, 41], [6, 57], [7, 43], [8, 40]],
  8: [[1, 51], [2, 50], [3, 43], [4, 40], [5, 46], [6, 52], [7, 39], [8, 45]],
  9: [[1, 79], [2, 49], [3, 39], [4, 59], [5, 59], [6, 56], [7, 50], [8, 53]],
  10: [[1, 45], [2, 26], [3, 64], [4, 39], [5, 40], [6, 95], [7, 31], [8, 38]],
  11: [[1, 41], [2, 44], [3, 34], [4, 44], [5, 31], [6, 56], [7, 38], [8, 25]],
  12: [[1, 41], [3, 45], [4, 31], [5, 51], [6, 32], [8, 35]],
}
export const THEME_ICONS: Record<number, string> = {
  1: 'school', 2: 'books', 3: 't-shirt', 4: 'house-with-garden', 5: 'cityscape', 6: 'globe-showing-europe-africa', 7: 'national-park', 8: 'rocket',
}
const COLORS: Category['color'][] = ['orange', 'blue', 'pink', 'yellow', 'slate', 'teal', 'green', 'purple']

export const themeColor = (no: number) => COLORS[no - 1]!

export const grades = Object.keys(COUNTS).map(Number)
const sources: Record<number, Record<number, ThemeSource>> = { 5: grade5 }

function build(grade: number, no: number, wordCount: number): Theme {
  const name = SPECIAL[`${grade}/${no}`] ?? NAMES[no]!
  const source = sources[grade]?.[no]
  if (!source) return { grade, no, name, wordCount, title: '', about: '' }
  const at = `okul/${grade}/${no}`
  const talk = situations.find((s) => s.id === source.talk)
  if (!talk) throw new Error(`Böyle bir kalıp durumu yok: ${source.talk}`)
  const groups = typeof source.words === 'string' ? undefined : source.words.map((group): WordGroup => ({
    name: group.name,
    decks: group.parts.map((part) => ({
      id: `${at}/kelimeler/${part.id}`, name: part.name, color: group.color, icon: part.icon, cards: pick(part.words),
    })),
  }))
  const cards = groups ? groups.flatMap((g) => g.decks.flatMap((d) => d.cards)) : pick(source.words as string)
  return {
    grade, no, name, title: source.title, about: source.about, wordCount: cards.length,
    content: {
      words: { id: `${at}/kelimeler`, name, color: themeColor(no), icon: THEME_ICONS[no]!, cards },
      groups,
      talk: { ...talk, id: `${at}/kaliplar` },
      grammar: source.grammar,
      reading: source.reading,
      exam: source.exam,
    },
  }
}
export const themes: Theme[] = grades.flatMap((grade) => COUNTS[grade]!.map(([no, wordCount]) => build(grade, no, wordCount)))


/** Kartla çalışılan bütün desteler; id aynı zamanda adrestir. */
export const decks: Category[] = [
  ...categories, ...situations,
  ...themes.flatMap(({ content: c }) => (c ? [...(c.groups?.flatMap((g) => g.decks) ?? [c.words]), c.talk] : [])),
]

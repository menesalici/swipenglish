import { categories, type Card, type Category } from './cards.ts'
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

export interface Theme {
  grade: number
  no: number
  name: string
  title: string
  wordCount: number
  /** Hazırlanmış temalarda dolu gelir. */
  content?: {
    words: Category
    talk: Category
    grammar: GrammarTopic[]
    exam: { title: string; text: string[]; questions: Question[] }
  }
}

const pool = new Map(categories.flatMap((c) => c.cards).map((card) => [card.id, card]))
const pick = (ids: string): Card[] => ids.split(' ').map((id) => {
  const card = pool.get(id)
  if (!card) throw new Error(`Havuzda böyle bir kelime yok: ${id}`)
  return card
})

const nature: Theme['content'] = {
  words: {
    id: 'okul/5/7/kelimeler', name: 'Doğa', color: 'green', icon: 'national-park',
    cards: pick('lion tiger bear wolf giraffe monkey elephant zebra penguin parrot snake crocodile gorilla leopard whale eagle shark seal seagull bird insect reptile mammal tail tusk paw wing farm field forest jungle river coast savanna ocean sky national-park attack move hunt run survive talk fly climb swing wild huge enormous furry quiet scary quick strong dangerous fast slow'),
  },
  talk: { ...situations.find((s) => s.id === 'hayvan-sohbeti')!, id: 'okul/5/7/kaliplar' },
  grammar: [
    {
      name: 'can / can’t',
      examples: [['Penguins *can* swim.', 'Penguenler yüzebilir.'], ['Penguins *can’t* fly.', 'Penguenler uçamaz.']],
      rule: 'can “yapabilir”, can’t “yapamaz” demek. Arkasından fiil yalın gelir: can swim.',
      order: [['An eagle can see a mouse.', 'sees'], ['Elephants can’t climb trees.', 'don’t']],
    },
    {
      name: 'must',
      examples: [['We *must* protect the forest.', 'Ormanı korumalıyız.'], ['You *must* be quiet here.', 'Burada sessiz olmalısın.']],
      rule: 'must “yapmak zorunda, yapmalı” demek. Arkasından yine yalın fiil gelir.',
      order: [['We must keep the river clean.', 'keeps'], ['Visitors must stay on the path.', 'to']],
    },
    {
      name: 'Where …?',
      examples: [['*Where do* bears live?', 'Ayılar nerede yaşar?'], ['*Where can* we see seals?', 'Fokları nerede görebiliriz?']],
      rule: 'Where “nerede” demek. Hemen ardından do, does ya da can, sonra kişi veya hayvan gelir.',
      order: [['Where do zebras live?', 'does'], ['Where can I find a parrot?', 'do']],
    },
    {
      name: 'bigger than / the biggest',
      examples: [['A bear is *bigger than* a wolf.', 'Ayı kurttan daha büyüktür.'], ['The whale is *the biggest* animal.', 'Balina en büyük hayvandır.']],
      rule: 'İki şeyi karşılaştırırken -er than, “en” derken the -est. Uzun sıfatlarda more … than ve the most.',
      order: [['A giraffe is taller than a zebra.', 'more'], ['Sharks are more dangerous than seals.', 'most']],
    },
  ],
  exam: {
    title: 'Green Valley National Park',
    text: [
      'Welcome to Green Valley National Park! Bears, wolves and eagles live here. You can see the bears near the river in the morning. The wolves are very quiet in the day, but you can hear them at night.',
      'Visitors must stay on the path. You can take photos, but you can’t feed the animals. Our food is bad for them.',
    ],
    questions: [
      { skill: 'Okuma', points: 15, ask: 'Where can you see the bears in the morning?', needs: [/river/i], sample: 'You can see them near the river.' },
      { skill: 'Okuma', points: 15, ask: 'Why can’t visitors feed the animals?', needs: [/bad|not good|isn.?t good|unhealthy/i], sample: 'Because our food is bad for them.' },
      { skill: 'Kelime', points: 15, ask: 'It is black and white. It can swim, but it can’t fly. It lives in cold places. What is it?', needs: [/penguin/i], sample: 'It is a penguin.' },
      { skill: 'Gramer', points: 15, ask: 'Look at the table. Compare the two animals. Use “faster than”.', table: [['Animal', 'Speed'], ['Giraffe', '55 km/h'], ['Elephant', '40 km/h']], needs: [/giraffes?\b.*\bfaster than\b.*elephant/i], sample: 'A giraffe is faster than an elephant.' },
      { skill: 'Gramer', points: 15, ask: 'Write two rules for the park. Use “must” and “can’t”.', long: true, needs: [/\bmust\b/i, /\bcan.?t\b|\bcannot\b/i], sample: 'You must be quiet. You can’t swim in the river.' },
      {
        skill: 'Yazma', points: 25, long: true,
        ask: 'Write 4–5 sentences about your favourite wild animal. What does it look like? Where does it live? What can it do?',
        sample: 'My favourite wild animal is the tiger. It is big, strong and orange. It lives in the jungle. It can run fast and climb trees. It is stronger than a wolf.',
        checklist: ['En az 4 cümle yazdım', 'Nasıl göründüğünü anlattım', 'Nerede yaşadığını yazdım', 'can kullandım', 'Büyük harf ve noktalara baktım'],
      },
    ],
  },
}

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

export const grades = Object.keys(COUNTS).map(Number)
export const themes: Theme[] = grades.flatMap((grade) => COUNTS[grade]!.map(([no, wordCount]) => ({
  grade, no, wordCount,
  name: SPECIAL[`${grade}/${no}`] ?? NAMES[no]!,
  title: grade === 5 && no === 7 ? 'Life in Nature' : '',
  content: grade === 5 && no === 7 ? nature : undefined,
})))
export const themeColor = (no: number) => COLORS[no - 1]!

/** Kartla çalışılan bütün desteler; id aynı zamanda adrestir. */
export const decks: Category[] = [
  ...categories, ...situations,
  ...themes.flatMap((t) => (t.content ? [t.content.words, t.content.talk] : [])),
]

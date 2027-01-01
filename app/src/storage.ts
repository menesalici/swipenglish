import type { Card, Category } from './data/cards'
import { decks as allDecks } from './data/school'

/** Ne için öğreniyor: okul için ise sınıfı, kendisi için ise 'me'. */
export type Goal = number | 'me'

/** Yarım kalan deste. Listede en son oynanan deste en baştadır. */
export interface OpenDeck {
  category: Category
  cards: Card[]
  index: number
  again: Card[]
}

const KNOWN = 'swipenglish.known'
const WRITTEN = 'swipenglish.written'
const GOAL = 'swipenglish.goal'
const DECKS = 'swipenglish.decks'

// Gizli sekmede localStorage kapalı olabilir; uygulama yine de çalışmalı.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* kaydedilemedi, sorun değil */
  }
}
function readList(key: string): unknown[] {
  try {
    const value: unknown = JSON.parse(read(key) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export const loadKnown = () => new Set(readList(KNOWN).filter((v) => typeof v === 'string'))
export const saveKnown = (known: Set<string>) => write(KNOWN, JSON.stringify([...known]))

/** Yazarak da doğru bilinen kelimeler. */
export const loadWritten = () => new Set(readList(WRITTEN).filter((v) => typeof v === 'string'))
export const saveWritten = (written: Set<string>) => write(WRITTEN, JSON.stringify([...written]))

/** Daha sorulmadıysa null. */
export const loadGoal = (): Goal | null => {
  const saved = read(GOAL)
  return saved === 'me' ? 'me' : Number(saved) || null
}
export const saveGoal = (goal: Goal) => write(GOAL, String(goal))

/**
 * Kayıttaki kartlardan biri artık yoksa o deste atlanır ve baştan başlar.
 * Deste yarım kaldıktan sonra eklenen kartlar sıradaki kart olarak araya girer.
 */
export function loadDecks(): OpenDeck[] {
  const known = loadKnown()
  return readList(DECKS).flatMap((value) => {
    const saved = (value ?? {}) as Record<string, unknown>
    const category = allDecks.find((c) => c.id === saved.category)
    if (!category || !Array.isArray(saved.cards) || !Array.isArray(saved.again)) return []
    const find = (ids: unknown[]) => ids.flatMap((id) => category.cards.find((c) => c.id === id) ?? [])
    const cards = find(saved.cards)
    const again = find(saved.again)
    const index = Number(saved.index)
    const valid = cards.length === saved.cards.length && again.length === saved.again.length
      && Number.isInteger(index) && index > 0 && index < cards.length && again.length <= index
    if (!valid) return []
    // Tekrar turunda eksik kartlar zaten bilinenlerdir; onlar geri gelmez.
    const added = category.cards.filter((card) => !cards.includes(card) && !known.has(card.id))
    return [{ category, cards: [...cards.slice(0, index), ...added, ...cards.slice(index)], index, again }]
  })
}
export const saveDecks = (decks: OpenDeck[]) => {
  const ids = (cards: Card[]) => cards.map((c) => c.id)
  write(DECKS, JSON.stringify(decks.map((d) => (
    { category: d.category.id, cards: ids(d.cards), index: d.index, again: ids(d.again) }
  ))))
}

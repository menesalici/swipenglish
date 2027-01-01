import { artUrl } from './art'
import { artNames, categories, type Card, type Category } from './data/cards'
import { decks as allDecks } from './data/school'
import { loadDecks, loadKnown, type OpenDeck } from './storage'

// Görseller burada tutulur ki tarayıcı çözülmüş halini bellekten atmasın.
const loading = new Map<string, { image: HTMLImageElement; done: Promise<unknown> }>()

/** Kartların çizimlerini indirip çözer; kart göründüğünde çizim de hazır olur. */
export function loadArt(cards: Card[]): Promise<unknown> {
  return Promise.all(cards.flatMap((card) => [...artNames(card.art), ...(card.slots ?? []).map((slot) => slot.art)]).map((name) => {
    let entry = loading.get(name)
    if (!entry) {
      const image = new Image()
      image.src = artUrl(name)
      // İnmezse unut: sonraki denemede yeniden istensin.
      entry = { image, done: image.decode().catch(() => loading.delete(name)) }
      loading.set(name, entry)
    }
    return entry.done
  }))
}

/** Ana sayfada öne çıkan deste: yarım kalan, yoksa bilinmeyen kartı olan ilk deste. */
export function featured(decks: OpenDeck[], known: Set<string>) {
  const open = decks[0]
  const category: Category = open?.category
    ?? categories.find((c) => c.cards.some((card) => !known.has(card.id))) ?? categories[0]!
  const cards = open?.cards ?? category.cards
  const index = open?.index ?? 0
  return { open: Boolean(open), category, index, front: cards[index]!, left: cards.length - index }
}

/** Bir ekran açılmadan önce ilk görünecek çizimleri hazırlar. Bağlantı yavaşsa en çok `limit` ms bekletir. */
export function prepare(route: string, limit: number): Promise<unknown> {
  const decks = loadDecks()
  const category = allDecks.find((c) => c.id === route)
  let cards: Card[]
  if (category) {
    const open = decks.find((d) => d.category === category)
    const index = open?.index ?? 0
    cards = (open?.cards ?? category.cards).slice(index, index + 4)
  } else {
    cards = route && route !== 'konular' ? [] : [featured(decks, loadKnown()).front]
  }
  return Promise.race([loadArt(cards), new Promise((resolve) => setTimeout(resolve, limit))])
}

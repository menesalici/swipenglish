import { artFile } from './data/cards'

// Dosya adlarına içerik özeti eklenir; tarayıcı bir kez indirdiğini bir daha sormaz.
const cards = import.meta.glob<string>('./generated/*.webp', { eager: true, query: '?url', import: 'default' })
// Deste simgeleri küçük: uygulamanın içine gömülür ve sayfayla aynı anda görünür.
const icons = import.meta.glob<string>('./generated/icons/*.webp', { eager: true, query: '?inline', import: 'default' })

export const artUrl = (name: string) => cards[`./generated/${artFile(name)}`]!
export const iconUrl = (name: string) => icons[`./generated/icons/${artFile(name)}`]!

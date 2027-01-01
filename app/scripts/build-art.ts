// cards.ts içinde adı geçen çizimleri ikon setlerinden çıkarıp public/art klasörüne yazar.
// "npm run dev" ve "npm run build" bunu kendiliğinden çalıştırır.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { artFile, artNames, categories } from '../src/data/cards.ts'

interface IconSet {
  width?: number
  height?: number
  icons: Record<string, { body: string; width?: number; height?: number }>
  aliases?: Record<string, { parent: string }>
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'art')
const require = createRequire(import.meta.url)
const sets = new Map<string, IconSet>()

function loadSet(prefix: string): IconSet {
  let set = sets.get(prefix)
  if (!set) {
    set = require(`@iconify-json/${prefix}/icons.json`) as IconSet
    sets.set(prefix, set)
  }
  return set
}

function svgFor(name: string): string | null {
  const [prefix, icon] = name.includes(':') ? name.split(':') : ['fluent-emoji', name]
  if (prefix === 'custom') {
    const file = join(root, 'art', 'custom', `${icon}.svg`)
    return existsSync(file) ? readFileSync(file, 'utf8') : null
  }
  const set = loadSet(prefix)
  const data = set.icons[icon] ?? set.icons[set.aliases?.[icon]?.parent ?? '']
  if (!data) return null
  const w = data.width ?? set.width ?? 16
  const h = data.height ?? set.height ?? 16
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w * 8}" height="${h * 8}">${data.body}</svg>`
}

const problems: string[] = []
const ids = new Set<string>()
const names = new Set<string>()
for (const category of categories) {
  names.add(category.icon)
  for (const card of category.cards) {
    if (ids.has(card.id)) problems.push(`Aynı id iki kez kullanılmış: ${card.id}`)
    ids.add(card.id)
    artNames(card.art).forEach((name) => names.add(name))
    const hasAudio = existsSync(join(root, 'public', 'audio', `${card.id}.mp3`))
    if (hasAudio !== Boolean(card.audio)) {
      problems.push(`${card.id}: audio ${card.audio ? 'true ama dosya yok' : 'yazılmamış ama dosya var'}`)
    }
  }
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
for (const name of names) {
  const svg = svgFor(name)
  if (svg) writeFileSync(join(out, artFile(name)), svg)
  else problems.push(`Çizim bulunamadı: ${name}`)
}

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`${ids.size} kart, ${names.size} çizim hazır.`)

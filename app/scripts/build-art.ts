// cards.ts içinde adı geçen çizimleri ikon setlerinden çıkarıp src/generated klasörüne yazar.
// SVG yerine WebP üretir: iPhone, SVG içindeki gölge efektlerini düşük çözünürlükte çiziyor.
// "npm run dev" ve "npm run build" bunu kendiliğinden çalıştırır.
import { createRequire } from 'node:module'
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { artFile, artNames, categories } from '../src/data/cards.ts'
import { situations } from '../src/data/phrases.ts'
import { decks, THEME_ICONS } from '../src/data/school.ts'

interface IconSet {
  width?: number
  height?: number
  icons: Record<string, { body: string; width?: number; height?: number }>
  aliases?: Record<string, { parent: string }>
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'src', 'generated')
/** Kart çizimi en fazla ~270 px; 3x ekranlarda da net dursun. */
const CARD_SIZE = 768
/** Deste ve köşe simgeleri en fazla 66 px. */
const ICON_SIZE = 200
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

/** Çizimin kaynağı: SVG metni ya da "gemini:shirt" için hazır WebP. */
function sourceFor(name: string): string | Buffer | null {
  const [prefix, icon] = name.includes(':') ? name.split(':') : ['fluent-emoji', name]
  if (prefix === 'gemini') {
    const file = join(root, 'art', 'gemini', `${icon}.webp`)
    return existsSync(file) ? readFileSync(file) : null
  }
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
const icons = new Set([...decks.map((deck) => deck.icon), ...Object.values(THEME_ICONS)])
icons.forEach((name) => names.add(name))
const hasAudio = (file: string) => existsSync(join(root, 'public', 'audio', `${file}.mp3`))
for (const category of [...categories, ...situations]) {
  for (const card of category.cards) {
    if (ids.has(card.id)) problems.push(`Aynı id iki kez kullanılmış: ${card.id}`)
    ids.add(card.id)
    artNames(card.art).forEach((name) => names.add(name))
    card.slots?.forEach((slot) => names.add(slot.art))
    if (!card.art && !card.ex) problems.push(`Çizimi de örnek cümlesi de yok: ${card.id}`)
    const files = card.slots ? card.slots.map((_, i) => `${card.id}-${i}`) : card.ex ? [card.id, `${card.id}-s`] : [card.id]
    files.filter((file) => !hasAudio(file)).forEach((file) => problems.push(`Ses dosyası yok: ${file} (tools/audio klasöründe npm start)`))
  }
}

mkdirSync(join(out, 'icons'), { recursive: true })
/** Çizilmiş dosyaların kaynağının özeti; kaynağı ve boyutu değişmeyen çizim yeniden üretilmez. */
const listFile = join(out, 'list.json')
const before: Record<string, string> = existsSync(listFile) ? JSON.parse(readFileSync(listFile, 'utf8')) : {}
const after: Record<string, string> = {}

async function save(file: string, source: string | Buffer, size: number, quality: number) {
  after[file] = createHash('sha256').update(`${size} ${quality} `).update(source).digest('hex').slice(0, 16)
  if (before[file] === after[file] && existsSync(join(out, file))) return
  await draw(source, size).webp({ quality }).toFile(join(out, file))
}

function draw(svg: string | Buffer, size: number) {
  if (typeof svg !== 'string') return sharp(svg).resize(size, size)
  const width = Number(/<svg[^>]*?\swidth="([\d.]+)"/.exec(svg)?.[1] ?? /viewBox="\S+ \S+ ([\d.]+)/.exec(svg)?.[1])
  return sharp(Buffer.from(svg), { density: Math.min(2400, (72 * size) / width) })
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
}

await Promise.all([...names].map(async (name) => {
  const source = sourceFor(name)
  if (!source) {
    problems.push(`Çizim bulunamadı: ${name}`)
    return
  }
  await save(artFile(name), source, CARD_SIZE, 86)
  if (icons.has(name)) await save(`icons/${artFile(name)}`, source, ICON_SIZE, 88)
}))
for (const file of readdirSync(out, { recursive: true, encoding: 'utf8' })) {
  const path = file.replaceAll('\\', '/')
  if (path.endsWith('.webp') && !after[path]) rmSync(join(out, file))
}
writeFileSync(listFile, JSON.stringify(after))
const logo = sourceFor('lion')
if (logo) await draw(logo, 180).png().toFile(join(root, 'public', 'icon.png'))

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`${ids.size} kart, ${names.size} çizim hazır.`)

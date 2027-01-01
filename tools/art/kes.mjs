// Gemini'de üretilen 2x2 resmi dört çizime ayırır, beyaz zeminini saydam yapar ve app/art/gemini klasörüne yazar:
//
//   node tools/art/kes.mjs resim.jpg shirt fridge lake desk
//
// Sıra: sol üst, sağ üst, sol alt, sağ alt. Boş bırakılacak köşe için "-" yaz.
// Çizimin arasında küçük beyaz boşluklar kaldıysa adın sonuna "+" koy (desk+); beyaz düğme gibi parçaları da silebileceği için varsayılan değil.
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'app')
const sharp = createRequire(join(app, 'package.json'))('sharp')
const out = join(app, 'art', 'gemini')
const SIZE = 768
/** Hazır çizimlerdeki kadar kenar boşluğu. */
const MARGIN = 30
/** Bundan açık pikseller, kenardan ulaşılabiliyorsa zemindir. */
const WHITE = 238
/** Çizimin içinde kalan boşluk (masa ayaklarının arası): bu kadar büyük ve bembeyazsa o da zemindir. */
const HOLE = 250
const HOLE_AREA = 0.0012

const [file, ...names] = process.argv.slice(2)
if (!file || names.length !== 4) throw new Error('Kullanım: node kes.mjs resim.jpg ad1 ad2 ad3 ad4')
mkdirSync(out, { recursive: true })
const { width, height } = await sharp(file).metadata()

for (const [i, given] of names.entries()) {
  if (given === '-') continue
  const name = given.replace('+', '')
  const area = given.endsWith('+') ? HOLE_AREA / 12 : HOLE_AREA
  const w = width >> 1
  const h = height >> 1
  const { data } = await sharp(file).extract({ left: (i % 2) * w, top: (i >> 1) * h, width: w, height: h })
    .removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const low = (p) => Math.min(data[p * 3], data[p * 3 + 1], data[p * 3 + 2])

  // Zemini bul: kenardan başlayan dolgu, sonra içeride kalan büyük beyaz boşluklar.
  const back = new Uint8Array(w * h)
  const fill = (start, limit, seen) => {
    const stack = [...start]
    const found = []
    for (const p of stack) seen[p] = 1
    while (stack.length) {
      const p = stack.pop()
      found.push(p)
      const x = p % w
      for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) {
        if (q >= 0 && q < w * h && !seen[q] && low(q) >= limit) { seen[q] = 1; stack.push(q) }
      }
    }
    return found
  }
  const edge = []
  for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x)
  for (let y = 0; y < h; y++) edge.push(y * w, y * w + w - 1)
  if (edge.some((p) => low(p) < WHITE)) console.warn(`${name}: çizim çeyreğin kenarına değiyor`)
  fill(edge.filter((p) => low(p) >= WHITE), WHITE, back)
  const seen = back.slice()
  for (let p = 0; p < w * h; p++) {
    if (seen[p] || low(p) < HOLE) continue
    const hole = fill([p], HOLE, seen)
    if (hole.length > area * w * h) fill(hole, WHITE, back)
  }

  // Kenar pikselleri beyazla karışık: zemine yakın 3 piksellik şeritte rengin içindeki beyazı ayıkla.
  const rgba = Buffer.alloc(w * h * 4)
  const depth = new Uint8Array(w * h).fill(9)
  let ring = []
  for (let p = 0; p < w * h; p++) if (back[p]) { depth[p] = 0; ring.push(p) }
  for (let d = 1; d <= 5; d++) {
    const next = []
    for (const p of ring) for (const q of [p - 1, p + 1, p - w, p + w]) if (q >= 0 && q < w * h && depth[q] === 9) { depth[q] = d; next.push(q) }
    ring = next
  }
  for (let p = 0; p < w * h; p++) {
    const [r, g, b] = [data[p * 3], data[p * 3 + 1], data[p * 3 + 2]]
    if (!depth[p]) continue
    let alpha = 1
    let color = [r, g, b]
    if (depth[p] <= 3) {
      // En yakın sağlam (5. derinlikteki) pikselin rengini örnek al.
      let best
      let near = Infinity
      for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) {
        const q = p + dy * w + dx
        const dist = dx * dx + dy * dy
        if (q >= 0 && q < w * h && depth[q] >= 4 && depth[q] && dist < near) { near = dist; best = q }
      }
      if (best !== undefined) {
        const solid = [data[best * 3], data[best * 3 + 1], data[best * 3 + 2]]
        const range = solid.map((c) => 255 - c)
        const k = range.indexOf(Math.max(...range))
        alpha = range[k] < 12 ? 1 : Math.min(1, Math.max(0, (255 - color[k]) / range[k]))
        if (alpha < 1) color = solid
      }
    }
    rgba.set([...color, Math.round(alpha * 255)], p * 4)
  }
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 })
    .resize(SIZE - 2 * MARGIN, SIZE - 2 * MARGIN, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 88 }).toFile(join(out, `${name}.webp`))
  console.log(`${name}: hazır`)
}

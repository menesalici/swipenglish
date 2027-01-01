// Gemini'de üretilen 2x2 resmi dört çizime ayırır, beyaz zeminini saydam yapar ve app/art/gemini klasörüne yazar:
//
//   node tools/art/kes.mjs resim.jpg shirt fridge lake desk
//
// Sıra: sol üst, sağ üst, sol alt, sağ alt. Boş bırakılacak köşe için "-" yaz.
// Çizimin arasında küçük beyaz boşluklar kaldıysa adın sonuna "+" koy (desk+); beyaz düğme gibi parçaları da silebileceği için varsayılan değil.
// Çizimin kendi beyazı da silinirse (beyaz gömlek kolu) adın sonuna "!" koy (waiter!).
// Yine de içinde oyuk açılıyorsa "#" ve kapanacak oyuğun piksel yarıçapını yaz (photo!#30): dar oyuklar çizimin kendi beyazıyla kapanır.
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
  const name = given.replace(/[+!]|#\d+/g, '')
  const area = given.includes('+') ? HOLE_AREA / 12 : given.includes('!') ? HOLE_AREA * 5 : HOLE_AREA
  const white = given.includes('!') ? 249 : WHITE
  const w = width >> 1
  const h = height >> 1
  const part = sharp(file).extract({ left: (i % 2) * w, top: (i >> 1) * h, width: w, height: h }).removeAlpha()
  const data = await part.clone().raw().toBuffer()
  // JPEG'in kenarlarda bıraktığı kir, hassas eşikte çizim sanılmasın.
  const look = given.includes('!') ? await part.clone().blur(2.2).raw().toBuffer() : data
  const low = (p) => Math.min(look[p * 3], look[p * 3 + 1], look[p * 3 + 2])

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
  if (edge.some((p) => low(p) < white)) console.warn(`${name}: çizim çeyreğin kenarına değiyor`)
  fill(edge.filter((p) => low(p) >= white), white, back)
  const seen = back.slice()
  for (let p = 0; p < w * h; p++) {
    if (seen[p] || low(p) < HOLE) continue
    const hole = fill([p], HOLE, seen)
    if (hole.length > area * w * h) fill(hole, white, back)
  }

  if (given.includes('#')) {
    const wide = Number(/#(\d+)/.exec(given)[1])
    // Çizimi birkaç piksel büyütüp geri küçült: dar oyuklar kapanır, dış hat aynı kalır.
    const far = distance(back, 0, w, h)
    const grown = back.map((_, p) => (far[p] > wide ? 1 : 0))
    const inner = distance(grown, 1, w, h)
    for (let p = 0; p < w * h; p++) if (back[p] && !grown[p] && inner[p] > wide + 1) back[p] = 0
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

/** Her pikselin, değeri `value` olan en yakın piksele uzaklığı. */
function distance(mask, value, w, h) {
  const d = new Float32Array(w * h).fill(1e6)
  const near = (p, q, step) => { if (d[q] + step < d[p]) d[p] = d[q] + step }
  for (let p = 0; p < w * h; p++) {
    if (mask[p] === value) { d[p] = 0; continue }
    const x = p % w
    if (x) near(p, p - 1, 1)
    if (p >= w) { near(p, p - w, 1); if (x) near(p, p - w - 1, Math.SQRT2); if (x < w - 1) near(p, p - w + 1, Math.SQRT2) }
  }
  for (let p = w * h - 1; p >= 0; p--) {
    const x = p % w
    if (x < w - 1) near(p, p + 1, 1)
    if (p < w * (h - 1)) { near(p, p + w, 1); if (x < w - 1) near(p, p + w + 1, Math.SQRT2); if (x) near(p, p + w - 1, Math.SQRT2) }
  }
  return d
}

// Kartlardaki kelimeleri Kokoro ile tek sesten okutur, app/public/audio klasörüne yazar.
// Yalnızca yeni ya da okunuşu değişen kelimeleri üretir:
//
//   cd tools/audio && npm install && npm start
//
// İlk çalıştırmada Hugging Face'ten ~92 MB model indirir. Vercel bunu çalıştırmaz; üretilen mp3'ler depoda durur.
import { fork } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { phonemize } from 'phonemizer'
import { categories } from '../../app/src/data/cards.ts'

const file = fileURLToPath(import.meta.url)
const out = join(dirname(file), '..', '..', 'app', 'public', 'audio')
const manifestFile = join(dirname(file), 'sounds.json')
const WORKERS = 3
const RATE = 24000
const VOICE = 'af_heart'
const SPEED = 0.9
/** Ses, hız ya da aşağıdaki işleme değişince sayıyı artır: bütün kelimeler yeniden üretilir. */
const RECIPE = `${VOICE} ${SPEED} v1`

/** Otomatik okunuşun yanıldığı kelimeler (CMU sözlüğüyle karşılaştırılarak bulundu). */
const FIXES = {
  Courgette: 'kʊɹʒˈɛt',
  Mercury: 'mˈɜɹkjəɹi',
  Onion: 'ˈʌnjən',
  Uranus: 'jˈʊɹənəs',
  Zero: 'zˈɪɹO',
}

/** espeak'in ses alfabesini Kokoro'nun eğitildiği alfabeye çevirir; sıra önemli. */
const ALPHABET = [
  ['tʃ', 'ʧ'], ['dʒ', 'ʤ'], ['eɪ', 'A'], ['aɪ', 'I'], ['aʊ', 'W'], ['ɔɪ', 'Y'], ['oʊ', 'O'], ['əl', 'ᵊl'], ['ɚ', 'əɹ'],
  ['ɐ', 'ə'], ['ɜːɹ', 'ɜɹ'], ['ɜː', 'ɜɹ'], ['ɪə', 'iə'], ['ː', ''], ['ɾ', 'T'], ['o', 'ɔ'], ['ɹɹ', 'ɹ'],
]

async function soundsOf(text) {
  if (FIXES[text]) return FIXES[text]
  const ipa = (await phonemize(text, 'en-us')).join(' ').trim()
  return ALPHABET.reduce((sounds, [from, to]) => sounds.replaceAll(from, to), ipa)
}

/** Modelin her seste bıraktığı 4,8 kHz'lik ince çınlamayı siler. */
function notch(x, hz = 4800, q = 25) {
  const w = (2 * Math.PI * hz) / RATE
  const alpha = Math.sin(w) / (2 * q)
  const [b0, b1, a1, a2] = [1, -2 * Math.cos(w), -2 * Math.cos(w), 1 - alpha].map((v) => v / (1 + alpha))
  const y = new Float32Array(x.length)
  for (let i = 0; i < x.length; i++) {
    y[i] = b0 * (x[i] + (x[i - 2] ?? 0)) + b1 * (x[i - 1] ?? 0) - a1 * (y[i - 1] ?? 0) - a2 * (y[i - 2] ?? 0)
  }
  return y
}

const FRAME = RATE / 200
const rms = (x, from, to) => Math.sqrt(x.subarray(from, to).reduce((sum, v) => sum + v * v, 0) / (to - from))

/** Taşıyıcı cümleden sonraki boşluğu bulup yalnızca kelimeyi alır. */
function cutWord(x) {
  const levels = Array.from({ length: Math.floor(x.length / FRAME) }, (_, i) => rms(x, i * FRAME, (i + 1) * FRAME))
  const floor = Math.max(...levels) * 10 ** (-34 / 20)
  const loud = levels.flatMap((level, i) => (level > floor ? [i] : []))
  const next = loud.findIndex((frame, i) => i > 0 && frame - loud[i - 1] > 16)
  const carrierEnd = (loud[next - 1] * FRAME) / RATE
  if (next < 0 || carrierEnd < 0.8 || carrierEnd > 1.5) throw new Error('cümle ile kelime arasındaki boşluk bulunamadı')
  const from = loud[next] * FRAME - 0.05 * RATE
  const to = Math.min(x.length, (loud.at(-1) + 1) * FRAME + 0.08 * RATE)
  const word = x.slice(from, to)
  const fadeIn = 0.01 * RATE
  const fadeOut = 0.05 * RATE
  for (let i = 0; i < fadeIn; i++) word[i] *= i / fadeIn
  for (let i = 0; i < fadeOut; i++) word[word.length - 1 - i] *= i / fadeOut
  return word
}

/** Her kelimeyi aynı yükseklikte duyulacak düzeye getirir; sığmayan tek tük tepeyi yumuşatır. */
function level(x) {
  const frames = Array.from({ length: Math.floor(x.length / FRAME) }, (_, i) => rms(x, i * FRAME, (i + 1) * FRAME))
  const active = frames.filter((v) => v > Math.max(...frames) / 10)
  const loudness = Math.sqrt(active.reduce((sum, v) => sum + v * v, 0) / active.length)
  const y = x.map((v) => (v * 10 ** (-17 / 20)) / loudness)
  if (y.every((v) => Math.abs(v) <= 0.9)) return y
  return y.map((v) => (Math.abs(v) < 0.6 ? v : Math.sign(v) * (0.6 + 0.3 * Math.tanh((Math.abs(v) - 0.6) / 0.3))))
}

async function work(todo) {
  const [{ KokoroTTS }, { Mp3Encoder }] = await Promise.all([import('kokoro-js'), import('@breezystack/lamejs')])
  const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'cpu' })
  for (const [id, sounds] of todo) {
    // Kokoro tek başına söylenen kısa kelimenin başına fazladan ses ekliyor; cümle içinde söyletip kesiyoruz.
    const { input_ids } = tts.tokenizer(`ðə wˈɜɹd ɪz: ${sounds}.`, { truncation: true })
    const { audio } = await tts.generate_from_ids(input_ids, { voice: VOICE, speed: SPEED })
    try {
      const word = level(cutWord(notch(audio)))
      const encoder = new Mp3Encoder(1, RATE, 64)
      const body = encoder.encodeBuffer(Int16Array.from(word, (v) => v * 32767))
      writeFileSync(join(out, `${id}.mp3`), Buffer.concat([Buffer.from(body), Buffer.from(encoder.flush())]))
      process.send({ id, sounds })
    } catch (error) {
      process.send({ id, error: error.message })
    }
  }
}

async function main() {
  const saved = existsSync(manifestFile) ? JSON.parse(readFileSync(manifestFile, 'utf8')) : {}
  const words = saved.recipe === RECIPE ? saved.words : {}
  const cards = categories.flatMap((category) => category.cards)
  const all = await Promise.all(cards.map(async (card) => [card.id, await soundsOf(card.en)]))
  const todo = all.filter(([id, sounds]) => words[id] !== sounds || !existsSync(join(out, `${id}.mp3`)))
  console.log(`${cards.length} kelimeden ${todo.length} tanesi üretilecek.`)

  const failed = []
  await Promise.all(todo.slice(0, WORKERS).map((_, part) => new Promise((done) => {
    const worker = fork(file)
    worker.on('message', ({ id, sounds, error }) => {
      if (error) failed.push(`${id}: ${error}`)
      else words[id] = sounds
    })
    worker.on('exit', done)
    worker.send(todo.filter((_, i) => i % WORKERS === part))
  })))

  const current = all.filter(([id]) => words[id]).map(([id]) => [id, words[id]])
  current.sort(([a], [b]) => a.localeCompare(b, 'en'))
  writeFileSync(manifestFile, `${JSON.stringify({ recipe: RECIPE, words: Object.fromEntries(current) }, null, 2)}\n`)
  const missing = all.filter(([id, sounds]) => words[id] !== sounds).map(([id]) => id)
  console.log(missing.length ? `Üretilemeyen: ${missing.join(', ')}\n${failed.join('\n')}` : 'Bütün sesler hazır.')
  if (missing.length) process.exitCode = 1
}

// Ana işlem listeyi böler, her parçayı bu dosyanın bir kopyası üretir.
if (process.send) process.once('message', (todo) => work(todo).finally(() => process.disconnect()))
else await main()

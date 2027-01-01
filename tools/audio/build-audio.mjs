// Kartlardaki kelimeleri, örnek cümleleri ve kalıpları Kokoro ile tek sesten okutur, app/public/audio klasörüne yazar:
// lion.mp3 kelime, lion-s.mp3 örnek cümlesi, p-can-i-have-0.mp3 kalıbın ilk hâli.
// Yalnızca yeni ya da okunuşu değişenleri üretir:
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
import { situations } from '../../app/src/data/phrases.ts'

const file = fileURLToPath(import.meta.url)
const out = join(dirname(file), '..', '..', 'app', 'public', 'audio')
const manifestFile = join(dirname(file), 'sounds.json')
const WORKERS = Number(process.env.WORKERS ?? 3)
const RATE = 24000
const VOICE = 'af_heart'
const SPEED = 0.9
/** Ses, hız ya da aşağıdaki işleme değişince sayıyı artır: bütün kelimeler yeniden üretilir. */
const RECIPE = `${VOICE} ${SPEED} v1`

/** Otomatik okunuşun yanıldığı kelimeler (CMU sözlüğüyle karşılaştırılarak bulundu). */
const FIXES = {
  Antalya: 'ɑntˈɑljə',
  Ayşe: 'ˈIʃɛ',
  Cotton: 'kˈɑtᵊn',
  Courgette: 'kʊɹʒˈɛt',
  Croissant: 'kɹəsˈɑnt',
  Kazakhstan: 'kˌɑzəkstˈɑn',
  Kyrgyzstan: 'kˈɪɹɡɪstˌɑn',
  Mercury: 'mˈɜɹkjəɹi',
  Onion: 'ˈʌnjən',
  Raincoat: 'ɹˈAnkOt',
  Türkiye: 'tˈɜɹkijə',
  Uranus: 'jˈʊɹənəs',
  Zero: 'zˈɪɹO',
}

/** espeak'in ses alfabesini Kokoro'nun eğitildiği alfabeye çevirir; sıra önemli. */
const ALPHABET = [
  ['tʃ', 'ʧ'], ['dʒ', 'ʤ'], ['eɪ', 'A'], ['aɪ', 'I'], ['aʊ', 'W'], ['ɔɪ', 'Y'], ['oʊ', 'O'], ['əl', 'ᵊl'], ['ɚ', 'əɹ'],
  ['ɐ', 'ə'], ['ɜːɹ', 'ɜɹ'], ['ɜː', 'ɜɹ'], ['ɪə', 'iə'], ['ː', ''], ['ɾ', 'T'], ['o', 'ɔ'], ['ɹɹ', 'ɹ'],
]

/** Cümle içinde de düzeltilmesi gereken kelimeler. */
const NAMES = /\b(Antalya|Ayşe|cotton|croissant|Kazakhstan|Kyrgyzstan|raincoat|Türkiye)\b/i

async function soundsOf(text) {
  const fixed = FIXES[text] ?? FIXES[text[0].toUpperCase() + text.slice(1)]
  if (fixed) return fixed
  if (NAMES.test(text)) {
    const parts = text.split(NAMES).map((part) => part.trim()).filter(Boolean)
    return (await Promise.all(parts.map(soundsOf))).join(' ')
  }
  const ipa = (await phonemize(text, 'en-us')).join(' ').trim()
  return ALPHABET.reduce((sounds, [from, to]) => sounds.replaceAll(from, to), ipa)
}

/** Cümlede noktalama korunur; tonlamayı o belirler. */
async function sentenceSounds(text) {
  const parts = text.replaceAll('’', "'").split(/([.,!?]+)/).map((part) => part.trim()).filter(Boolean)
  const sounds = await Promise.all(parts.map((part) => (/^[.,!?]/.test(part) ? part[0] : soundsOf(part))))
  return sounds.join(' ').replace(/ ([.,!?])/g, '$1')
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

function loudFrames(x) {
  const levels = Array.from({ length: Math.floor(x.length / FRAME) }, (_, i) => rms(x, i * FRAME, (i + 1) * FRAME))
  const floor = Math.max(...levels) * 10 ** (-34 / 20)
  return levels.flatMap((level, i) => (level > floor ? [i] : []))
}

function cutSentence(x) {
  const loud = loudFrames(x)
  return trim(x, loud[0], loud.at(-1))
}

/** Taşıyıcı cümleden sonraki boşluğu bulup yalnızca kelimeyi alır. */
function cutWord(x) {
  const loud = loudFrames(x)
  const next = loud.findIndex((frame, i) => i > 0 && frame - loud[i - 1] > 16)
  const carrierEnd = (loud[next - 1] * FRAME) / RATE
  if (next < 0 || carrierEnd < 0.8 || carrierEnd > 1.5) throw new Error('cümle ile kelime arasındaki boşluk bulunamadı')
  return trim(x, loud[next], loud.at(-1))
}

function trim(x, first, last) {
  const from = Math.max(0, first * FRAME - 0.05 * RATE)
  const to = Math.min(x.length, (last + 1) * FRAME + 0.08 * RATE)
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
  for (const [id, sounds, isSentence] of todo) {
    // Kokoro tek başına söylenen kısa kelimenin başına fazladan ses ekliyor; cümle içinde söyletip kesiyoruz.
    const say = async (text) => {
      const { input_ids } = tts.tokenizer(text, { truncation: true })
      return notch((await tts.generate_from_ids(input_ids, { voice: VOICE, speed: SPEED })).audio)
    }
    try {
      const word = level(isSentence ? cutSentence(await say(sounds)) : await say(`ðə wˈɜɹd ɪz: ${sounds}.`).then(cutWord)
        .catch(async () => cutWord(await say(`ðɪs wˈɜɹd ɪz: ${sounds}.`))))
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
  const phrases = situations.flatMap((situation) => situation.cards)
  const all = await Promise.all([
    ...cards.map(async (card) => [card.id, await soundsOf(card.en), false]),
    ...cards.filter((card) => card.ex).map(async (card) => [`${card.id}-s`, await sentenceSounds(card.ex[0]), true]),
    ...phrases.flatMap((card) => card.slots.map(async (slot, i) => [`${card.id}-${i}`, await sentenceSounds(slot.en.replace(/[[\]]/g, '')), true])),
  ])
  const todo = all.filter(([id, sounds]) => words[id] !== sounds || !existsSync(join(out, `${id}.mp3`)))
  console.log(`${all.length} sesten ${todo.length} tanesi üretilecek.`)

  const save = () => {
    const current = all.filter(([id]) => words[id]).map(([id]) => [id, words[id]])
    current.sort(([a], [b]) => a.localeCompare(b, 'en'))
    writeFileSync(manifestFile, `${JSON.stringify({ recipe: RECIPE, words: Object.fromEntries(current) }, null, 2)}\n`)
  }
  const failed = []
  let done = 0
  await Promise.all(todo.slice(0, WORKERS).map((_, part) => new Promise((finish) => {
    const worker = fork(file)
    worker.on('message', ({ id, sounds, error }) => {
      if (error) failed.push(`${id}: ${error}`)
      else words[id] = sounds
      // Yarıda kesilirse yapılanlar boşa gitmesin.
      if (++done % 25 === 0) save()
    })
    worker.on('exit', finish)
    worker.send(todo.filter((_, i) => i % WORKERS === part))
  })))

  save()
  const missing = all.filter(([id, sounds]) => words[id] !== sounds).map(([id]) => id)
  console.log(missing.length ? `Üretilemeyen: ${missing.join(', ')}\n${failed.join('\n')}` : 'Bütün sesler hazır.')
  if (missing.length) process.exitCode = 1
}

// Ana işlem listeyi böler, her parçayı bu dosyanın bir kopyası üretir.
if (process.send) process.once('message', (todo) => work(todo).finally(() => process.disconnect()))
else await main()

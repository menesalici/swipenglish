import type { Card } from './data/cards'

let current: HTMLAudioElement | undefined

function synthesize(text: string) {
  if (!('speechSynthesis' in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.9
  window.speechSynthesis.speak(utterance)
}

/** Kelimenin kaydını çalar; kayıt yüklenemezse tarayıcıya okutur. */
export function speak(card: Card) {
  current?.pause()
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  const audio = new Audio(`/audio/${card.id}.mp3`)
  current = audio
  audio.play().catch((error: DOMException) => {
    // Yeni bir ses başladığı için kesildiyse tekrar okutma.
    if (error.name !== 'AbortError') synthesize(card.en)
  })
}

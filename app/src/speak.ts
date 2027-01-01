import type { Card } from './data/cards'

let current: HTMLAudioElement | undefined

function synthesize(text: string) {
  if (!('speechSynthesis' in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.9
  window.speechSynthesis.speak(utterance)
}

function play(file: string, text: string) {
  current?.pause()
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  const audio = new Audio(`${import.meta.env.BASE_URL}audio/${file}.mp3`)
  current = audio
  audio.play().catch((error: DOMException) => {
    // Yeni bir ses başladığı için kesildiyse tekrar okutma.
    if (error.name !== 'AbortError') synthesize(text)
  })
}

/** Kartın kaydını çalar; kayıt yüklenemezse tarayıcıya okutur. Kalıpta `slot` seçili parçadır. */
export function speak(card: Card, slot = 0) {
  if (card.slots) play(`${card.id}-${slot}`, card.slots[slot]!.en.replace(/[[\]]/g, ''))
  else play(card.id, card.en)
}
export const speakExample = (card: Card) => play(`${card.id}-s`, card.ex![0])

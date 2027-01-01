export type Direction = 'en-tr' | 'tr-en'

const KNOWN = 'swipenglish.known'
const DIRECTION = 'swipenglish.direction'

// Gizli sekmede localStorage kapalı olabilir; uygulama yine de çalışmalı.
function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* kaydedilemedi, sorun değil */
  }
}

export function loadKnown(): Set<string> {
  try {
    const value: unknown = JSON.parse(read(KNOWN) ?? '[]')
    return new Set(Array.isArray(value) ? value.filter((v) => typeof v === 'string') : [])
  } catch {
    return new Set()
  }
}
export const saveKnown = (known: Set<string>) => write(KNOWN, JSON.stringify([...known]))

export const loadDirection = (): Direction => (read(DIRECTION) === 'tr-en' ? 'tr-en' : 'en-tr')
export const saveDirection = (direction: Direction) => write(DIRECTION, direction)

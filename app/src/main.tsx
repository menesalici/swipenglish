import '@fontsource-variable/gabarito'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { prepare } from './prepare'
import { readRoute } from './route'
import './styles.css'

// Yazı tipi ve ilk çizimler hazır olunca ekran tek seferde açılır.
const font = document.fonts.load('800 20px "Gabarito Variable"', 'Aşğİ').catch(() => undefined)
const limit = new Promise((resolve) => setTimeout(resolve, 3000))
await Promise.all([prepare(readRoute(), 3000), Promise.race([font, limit])])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

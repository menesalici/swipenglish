const base = {
  viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', stroke: 'currentColor',
  strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
} as const

export const SpeakerIcon = () => (
  <svg {...base}><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /></svg>
)
export const BackIcon = () => <svg {...base}><path d="M15 5l-7 7 7 7" /></svg>
export const CheckIcon = () => <svg {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
export const RepeatIcon = () => <svg {...base}><path d="M5 12a7 7 0 1 1 2.2 5.1M5 18.5v-4.6h4.6" /></svg>
export const SwapIcon = () => <svg {...base}><path d="M4 8.5h15l-4-4M20 15.5H5l4 4" /></svg>
export const ForwardIcon = () => <svg {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>

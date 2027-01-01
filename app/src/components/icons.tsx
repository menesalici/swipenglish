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
export const ForwardIcon = () => <svg {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const CardsIcon = () => <svg {...base}><rect x="8.5" y="3.5" width="12" height="15" rx="2.5" /><path d="M5 7.5 3.6 18a2.5 2.5 0 0 0 2.2 2.8l8.7 1" /></svg>
export const ChatIcon = () => <svg {...base}><path d="M12 4c5 0 9 3.2 9 7.4s-4 7.4-9 7.4c-1 0-2-.1-2.900-.4L4.500 20.500l.8-4C3.900 15.200 3 13.400 3 11.400 3 7.200 7 4 12 4z" /></svg>
export const SchoolIcon = () => <svg {...base}><path d="M2.500 9.500 12 5l9.500 4.500L12 14z" /><path d="M6.500 11.700V16c0 1.500 2.500 3 5.500 3s5.500-1.500 5.500-3v-4.300M21.500 9.500V15" /></svg>
export const PenIcon = () => <svg {...base}><path d="M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z" /><path d="M13.500 7 17 10.500" /></svg>
export const PuzzleIcon = () => <svg {...base}><rect x="3.500" y="4.500" width="8" height="6" rx="1.500" /><rect x="14.500" y="4.500" width="6" height="6" rx="1.500" /><rect x="3.500" y="13.500" width="5" height="6" rx="1.500" /><rect x="11.500" y="13.500" width="9" height="6" rx="1.500" /></svg>
export const SheetIcon = () => <svg {...base}><path d="M6 3.500h8.500L19 8v12.500H6z" /><path d="M9.500 12h6M9.500 16h4" /></svg>
export const BookIcon = () => <svg {...base}><path d="M12 6.5C10 5 7 4.500 3.500 4.500v14c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2v-14C17 4.500 14 5 12 6.500zM12 6.500v14" /></svg>

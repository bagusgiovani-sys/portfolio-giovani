export const heroPortraits = [
  { id: 'kemeja', label: 'Retro kemeja', src: '/assets/art-style-reference/retro-neo-giovani-kemeja.png' },
  { id: 'cool', label: 'Cool cel-shaded', src: '/assets/art-style-reference/retro-neo-giovani-cool.png' },
  { id: 'relaxed', label: 'Relaxed black shirt', src: '/assets/art-style-reference/retro-neo-giovani-relaxed.png' },
  { id: 'black-shirt', label: 'Black shirt', src: '/assets/art-style-reference/retro-neo-giovani-black-shirt.png' },
  { id: 'original', label: 'Original jacket', src: '/assets/art-style-reference/retro-neo-giovani-personal-v7.png' },
] as const
export type HeroPortraitId = (typeof heroPortraits)[number]['id']

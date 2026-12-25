import type { Config } from 'tailwindcss'

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: token('sky'),
        ink: token('ink'),
        grass: token('grass'),
        sand: token('sand'),
        soil1: token('soil1'),
        soil2: token('soil2'),
        soil3: token('soil3'),
        soil4: token('soil4'),
        rock: token('rock'),
        water: token('water'),
        paper: '#ffffff',
        coal: '#14161f',
        sun: '#ffd84f',
      },
      fontFamily: { sans: ['var(--font-bricolage)', 'sans-serif'] },
    },
  },
  plugins: [],
}
export default config

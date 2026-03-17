import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#FAF8F5',
        linen:     '#F0EBE3',
        sand:      '#D4C5B0',
        stone:     '#8B7355',
        bark:      '#3D2E1E',
        gold:      '#C9A882',
        'gold-dark': '#A8845C',
        sage:      '#6B8F71',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        accent:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
}
export default config

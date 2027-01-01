import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#E53E3E',
          50: '#FFF1F1',
          100: '#FFE0E0',
          500: '#E53E3E',
          600: '#C53030',
          700: '#9B2C2C',
        },
        ink: {
          DEFAULT: '#0A0A0A',
          soft: '#1A1A1A',
        },
        paper: {
          DEFAULT: '#FAF8F5',
          dark: '#141414',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        typewriter: [
          'var(--font-typewriter-body)',
          'Courier New',
          'Courier',
          'monospace',
        ],
        display: [
          'var(--font-typewriter-display)',
          'Courier New',
          'Courier',
          'monospace',
        ],
      },
      boxShadow: {
        stamp: '4px 4px 0 0 #000',
        'stamp-lg': '6px 6px 0 0 #000',
        'stamp-sm': '2px 2px 0 0 #000',
        'stamp-white': '4px 4px 0 0 #fff',
        'stamp-white-lg': '6px 6px 0 0 #fff',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(0.21, 0.47, 0.32, 0.98)',
      },
    },
  },
  plugins: [],
}

export default config

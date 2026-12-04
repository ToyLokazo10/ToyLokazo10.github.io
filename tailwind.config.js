/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        grove: {
          DEFAULT: '#2e7d32',
          light: '#4caf50',
        },
        gold: '#d4af37',
      },
      fontFamily: {
        display: ['Anton', 'Oswald', 'sans-serif'],
        sans: ['Oswald', 'sans-serif'],
        gothic: ['UnifrakturMaguntia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        gta: '4px 4px 0 0 rgba(0,0,0,0.9)',
        glow: '0 0 24px rgba(76,175,80,0.25)',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.15)' },
        },
      },
    },
  },
  plugins: [],
}

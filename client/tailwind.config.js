/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B1220',
          dark: '#080D18',
          card: '#14233D',
          cardHover: '#1B2E50',
          border: '#233554',
          gold: '#D6A84F',
          goldLight: '#F3CF84',
          goldDark: '#B88B35',
          green: '#10B981',
          greenHover: '#059669',
          blueAccent: '#2563EB',
          muted: '#94A3B8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px -5px rgba(214, 168, 79, 0.3)',
        'glow-green': '0 0 25px -5px rgba(16, 185, 129, 0.3)',
        'glow-blue': '0 0 25px -5px rgba(37, 99, 235, 0.25)',
      }
    },
  },
  plugins: [],
}
